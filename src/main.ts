import { Game } from 'phaser';

const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    scene: {
        preload: preload,
        create: create,
        update: update
    },
    backgroundColor: '#2d2d2d'
};

const game = new Game(config);

function preload(this: Phaser.Scene) {
    console.log('preload: assets will be loaded here');
}

function create(this: Phaser.Scene) {
    console.log('create: world is being built');
    this.add.text(400, 300, 'Hello Phaser 4!', {
        fontSize: '32px',
        color: '#fff'
    }).setOrigin(0.5);
}

function update(this: Phaser.Scene, time: number, delta: number) {
    // Nothing yet
}