import { Game, AUTO } from 'phaser';

const config: Phaser.Types.Core.GameConfig = {
    type: AUTO,   // اینجا دیگر Phaser.AUTO نیست، فقط AUTO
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
    console.log('preload');
}

function create(this: Phaser.Scene) {
    console.log('create');
    this.add.text(400, 300, 'Hello Phaser 4!', {
        fontSize: '32px',
        color: '#ffffff'
    }).setOrigin(0.5);
}

function update(this: Phaser.Scene) {
    // nothing
}