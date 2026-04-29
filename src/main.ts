import { Game, AUTO } from 'phaser';

const config: Phaser.Types.Core.GameConfig = {
    type: AUTO,
    width: 800,
    height: 600,
    scene: {
        preload: preload,
        create: create,
        update: update
    },
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 300 },
            debug: false
        }
    }
};

const game = new Game(config);

function preload(this: Phaser.Scene) {
    this.load.setPath('assets');
    this.load.image('sky', 'sky.png');
    this.load.image('ground', 'platform.png');
    this.load.image('star', 'star.png');
    this.load.image('bomb', 'bomb.png');
    this.load.spritesheet('dude', 'dude.png', {
        frameWidth: 32,
        frameHeight: 48
    });
}

function create(this: any) {
    this.add.image(400, 300, 'sky');

    this.platforms = this.physics.add.staticGroup();
    this.platforms.create(400, 568, 'ground').setScale(2).refreshBody();
    this.platforms.create(600, 400, 'ground');
    this.platforms.create(50, 250, 'ground');
    this.platforms.create(750, 220, 'ground');

    this.player = this.physics.add.sprite(100, 450, 'dude');

    this.player.setBounce(0.2); // ضریب جهش هنگام برخورد با اجسام
    this.player.setCollideWorldBounds(true); // جلوگیری از خروج از لبه‌های صفحه

    this.anims.create({
        key: 'left', // name of this animation
        frames: this.anims.generateFrameNumbers('dude', { start: 0, end: 3}),
        frameRate: 10,
        repeat: -1 // endless loop
    });

    this.anims.create({
        key: 'turn',
        frames: [ {key: 'dude' , frame: 4} ] // فریم 4 برای حالت ایستاده
    })

    this.anims.create({
        key: 'right',
        frames: this.anims.generateFrameNumbers('dude', { start: 5, end: 8}),
        frameRate: 10,
        repeat: -1
    });
}

function update(this: Phaser.Scene) {
    // later
}