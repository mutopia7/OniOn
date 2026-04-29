import { Game, AUTO } from 'phaser';
import * as Phaser from 'phaser';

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

    this.score = 0;
    this.scoreText = this.add.text(16, 16, 'Score: 0', {
        fontSize: '32px',
        color: '#fff'
    });

    this.cursors = this.input.keyboard.createCursorKeys();

    this.player = this.physics.add.sprite(100, 450, 'dude');

    this.physics.add.collider(this.player, this.platforms);

    this.player.setBounce(0.2); // ضریب جهش هنگام برخورد با اجسام
    this.player.setCollideWorldBounds(true); // جلوگیری از خروج از لبه‌های صفحه


    ['left', 'right', 'turn'].forEach(key => {
        if (this.anims.exists(key)) this.anims.remove(key);
    });


    this.anims.create({
        key: 'left', // name of this animation
        frames: this.anims.generateFrameNumbers('dude', { start: 0, end: 3 }),
        frameRate: 10,
        repeat: -1 // endless loop
    });

    this.anims.create({
        key: 'turn',
        frames: [{ key: 'dude', frame: 4 }] // فریم 4 برای حالت ایستاده
    })

    this.anims.create({
        key: 'right',
        frames: this.anims.generateFrameNumbers('dude', { start: 5, end: 8 }),
        frameRate: 10,
        repeat: -1
    });

    // for create stars

    this.stars = this.physics.add.group({
        key: 'star',
        repeat: 11,
        setXY: { x: 12, y: 0, stepX: 70 }
    });

    const starChildren = this.stars.getChildren();
    for (let i = 0; i < starChildren.length; i++) {
        const child = starChildren[i];
        const randomBounce = 0.2 + Math.random() * (0.4 - 0.2);
        child.setBounceY(randomBounce);
        child.setCollideWorldBounds(true);
    }

    this.physics.add.collider(this.stars, this.platforms);
    this.physics.add.overlap(this.player, this.stars, collectStar, undefined, this);

    // for create bombs

    this.bombs = this.physics.add.group();

    this.physics.add.collider(this.bombs, this.platforms);
    this.physics.add.overlap(this.player, this.bombs, hitBomb, undefined, this);

    // راهنمای انگلیسی در پایین
    this.add.text(400, 560, 'Use ← → to move, ↑ to jump. Collect stars, avoid bombs!', {
        fontSize: '18px',
        color: '#ffffff',
        backgroundColor: '#000000aa',
        padding: { x: 10, y: 5 }
    }).setOrigin(0.5);

}

function update(this: any) {
    // --- منطق حرکت در اینجا پیاده می‌شود ---

    // حرکت افقی (چپ و راست)
    if (this.cursors.left.isDown) {
        this.player.setVelocityX(-160);
        this.player.anims.play('left', true);
    }
    else if (this.cursors.right.isDown) {
        this.player.setVelocityX(160);
        this.player.anims.play('right', true);
    }
    else {
        // اگر هیچ کلید حرکتی فشرده نشده، سرعت افقی را صفر کن
        this.player.setVelocityX(0);
        this.player.anims.play('turn')
    }

    // حرکت عمودی (پرش)
    // بررسی می‌کند که آیا کلید 'up' فشرده شده و آیا بازیکن روی زمین (یا یک سکو) ایستاده است.
    if (this.cursors.up.isDown && this.player.body.touching.down) {
        this.player.setVelocityY(-330);
    }

}

function collectStar(this: any, player: any, star: any) {
    star.disableBody(true, true);  // ستاره را ناپدید کن
    this.score += 10;              // امتیاز را زیاد کن (فرض می‌کنیم this.score قبلاً تعریف شده)
    this.scoreText.setText('Score: ' + this.score); // متن را به‌روز کن

    // ایجاد بمب جدید در مکان تصادفی
    const x = Phaser.Math.Between(50, 750);
    const y = Phaser.Math.Between(50, 400); // در ارتفاعی که احتمالاً با سکو برخورد کند
    const bomb = this.bombs.create(x, y, 'bomb');
    bomb.setBounce(1);
    bomb.setCollideWorldBounds(true);
    bomb.setVelocity(Phaser.Math.Between(-100, 100), 20);
    // بمب با سکوها برخورد می‌کند (collider قبلاً اضافه شده)

    if (this.score >= 120) {
        winGame.call(this);
    }
}


function hitBomb(this: any, player: any, bomb: any) {
    this.physics.pause();                 // فیزیک را متوقف کن
    player.setTint(0xff0000);             // بازیکن را قرمز کن
    player.anims.play('turn');            // انیمیشن ایستاده را نشان بده
    this.gameOverText = this.add.text(400, 300, 'GAME OVER\nClick to restart', {
        fontSize: '48px',
        color: '#fff',
        align: 'center'
    }).setOrigin(0.5);
    // با کلیک روی صفحه، بازی دوباره راه‌اندازی شود
    this.input.once('pointerdown', () => {
        this.scene.restart();
    });
}

function winGame(this: any) {
    this.physics.pause();
    this.player.setTint(0x00ff00);
    this.player.anims.play('turn');
    this.add.text(400, 300, 'YOU WIN!\nClick to restart', {
        fontSize: '48px',
        color: '#00ff00',
        align: 'center'
    }).setOrigin(0.5);
    this.input.once('pointerdown', () => {
        this.scene.restart();
    });
}