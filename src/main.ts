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

function create(this: Phaser.Scene) {
    this.add.image(400, 300, 'sky');
}

function update(this: Phaser.Scene) {
    // later
}