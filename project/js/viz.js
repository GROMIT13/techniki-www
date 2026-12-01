function szkic(p) {
    let kontener;

    let color_background = "#0A1526";
    let color_player = "#D43769";
    let color_1 = "#B86EB6";
    let color_2 = "#CCCDE6";
    let color_3 = "#F77E57";
    let color_4 = "#E3DF78"; 
    let color_5 = "#6E85B8";

    let color_list = [color_background, color_player, color_1, color_2, color_3, color_4];

    // Width and height of coordinate system
    let r_width = 400;
    let r_height = 550;

    let imageScale_x = 1;
    let imageScale_y = 1;

    let timer = 0;

    let emmiter_1;

    let data = [];
    let emmiter_list = [];
    let player;

    let update_scene = true;
    let game_mode = false;
    let game_ended = false;
    let player_lost = false;
    let player_won = false;

    let reload = false;

    class Bullet {
    constructor({
        x = 200,
        y = 200,
        velocity = 5,
        acceleration = 0,
        angle = 0, 
        angularVelocity = 0,
        sprite = "circle",
        color = 3,
        dimensions = [8,8],
        lifeTime = 180
                } = {}) {
            this.x = x; // starting position x
            this.y = y; // starting position y
            this.velocity = velocity; // vector magnitude
            this.acceleration = acceleration; // vector magnitude
            this.angle = angle;
            this.angularVelocity = angularVelocity // angular velocity will be added to angle per frame
            this.sprite = sprite; // "circle", "triangle", "rect"
            this.color = color;
            this.dimensions = dimensions; // 2 element array with x and y scale
            this.lifeTime = lifeTime; // amount of frames in which bullet will die
        }

        draw()
        {
            p.push()
            p.fill(getColor(this.color));
            p.translate(this.x*imageScale_x,this.y*imageScale_y);
            p.rotate(p.radians(this.angle));
            p.scale(imageScale_x * this.dimensions[0], imageScale_y * this.dimensions[1])
        
            if(this.sprite == "circle")
                p.circle(0, 0, 1)
            else if (this.sprite == "rect")
                p.rect(-0.5, -0.5, 1, 1);
            else if (this.sprite == "triangle")
                p.triangle(-0.4, -0.6, -0.4, 0.6,1,0)
            p.pop()
        }

        update() {
            this.lifeTime -= 1;
            this.velocity += this.acceleration;
            this.angle += this.angularVelocity;
            let angle = p.radians(this.angle)
            let c = p.cos(angle)
            let s = p.sin(angle)
            this.x += this.velocity * c;
            this.y += this.velocity * s;
        }
    
    };

    class BulletEmitter {
    constructor({
        name = "ExamplePattern",
        x = 200,
        y = 200,
        angle = 0,
        angularVelocity = 10,
        angularAcceleration = 0,
        fireRate = 4,
        spread = 360,
        bulletsPerShot = 20,
        burstCount = 1,
        burstVelocity = 0.4,
        burstAcceleration = 0,
        referenceBullet = new Bullet()
        } = {}) {
            this.bulletList = [],
            this.name = name,
            this.x = x,
            this.y = y,
            this.angle = angle, //starting angle in witch bullets will be shot
            this.angularVelocity = angularVelocity, //
            this.angularAcceleration = angularAcceleration,
            this.fireRate = fireRate, // time in frames for next shot
            this.spread = spread,
            this.bulletsPerShot = bulletsPerShot,
            this.burstCount = burstCount,
            this.burstVelocity = burstVelocity,
            this.burstAcceleration = burstAcceleration,
            this.referenceBullet = referenceBullet //Bullet object witch will be base for bullet emitter
        }

    update() {
        this.angularVelocity += this.angularAcceleration;
        this.angle += this.angularVelocity;
        if(timer % this.fireRate == 0)
            this.shoot();

        for (let i = 0; i < this.bulletList.length; i++){
            this.bulletList[i].update();
            this.destroyBullet(i);
        }
    }

    draw() {
        for (let i = 0; i < this.bulletList.length; i++){
            this.bulletList[i].draw();
        }
    }

    destroyBullet(id) {
        if (this.bulletList[id].lifeTime <= 0){
            this.bulletList[id] = this.bulletList[this.bulletList.length - 1];
            this.bulletList.pop();
        }
    }

    shoot() {
        let spreadHalf = this.spread/2;
        for (let i = -spreadHalf; i < spreadHalf; i += this.spread/this.bulletsPerShot) {
            for(let j = 0; j < this.burstCount; j++) {
                this.bulletList.push(new Bullet({
                x: this.x,
                y: this.y,
                velocity: this.referenceBullet.velocity + this.burstVelocity * j,
                acceleration: this.referenceBullet.acceleration + this.burstAcceleration * j,
                angle: this.angle + i,
                angularVelocity: this.referenceBullet.angularVelocity,
                sprite: this.referenceBullet.sprite,
                color: this.referenceBullet.color,
                dimensions: this.referenceBullet.dimensions,
                lifeTime: this.referenceBullet.lifeTime
                }))
            }
        }
    }
    
    };

    class Player {
        constructor(borderCollisonBox,hitboxSize, speed, speedFocus) {
            this.x = 200,
            this.y = 500,
            this.borderCollisonBox = borderCollisonBox;
            this.hitboxSize = hitboxSize,
            this.speed = speed,
            this.speedFocus = speedFocus
        }

    reload(){
        this.x = 200;
        this.y = 500;
    }

    draw(){
        if(game_mode) { 
            draw_shape(this.x,this.y,"circle",0,1,[10,10]);
        }
    }

    update(){
        this.move();
        for (let i = 0; i < emmiter_list.length; i++){
            for (let j = 0; j < emmiter_list[i].bulletList.length; j++) {
                if(this.collides(emmiter_list[i].bulletList[j])){
                    player_lost = true;
                    game_ended = true;
                }
            }
        }
    }

    move() {
        let vec_x = 0;
        let vec_y = 0;
        let isFocused = false;

        if(p.keyIsDown(p.LEFT_ARROW) === true)
            vec_x -= 1;
        if(p.keyIsDown(p.RIGHT_ARROW) === true)
            vec_x += 1;
        if(p.keyIsDown(p.UP_ARROW) === true)
            vec_y -= 1;
        if(p.keyIsDown(p.DOWN_ARROW) === true)
            vec_y += 1;

        if(p.keyIsDown('z') === true)
            isFocused = true;
        
        
        if(p.abs(vec_x) + p.abs(vec_y) > 1.5){
            vec_x /= 1.4142135;
            vec_y /= 1.4142135;
        }

        if(isFocused){
            this.x += vec_x * this.speedFocus;
            this.y += vec_y * this.speedFocus;
        } else {
            this.x += vec_x * this.speed;
            this.y += vec_y * this.speed;
        }

        if(this.x < this.borderCollisonBox)
            this.x = this.borderCollisonBox;
        if(this.x > r_width - this.borderCollisonBox) 
            this.x = r_width - this.borderCollisonBox;
        if(this.y < this.borderCollisonBox)
            this.y = this.borderCollisonBox;
        if(this.y > r_height - this.borderCollisonBox) 
            this.y = r_height - this.borderCollisonBox;
    }

        collides(bullet) {
            let _dist = p.sqrt(p.pow((this.x - bullet.x),2) + p.pow((this.y - bullet.y),2))
            if (_dist < this.hitboxSize)
            return true;
            return false;
        }
    };

    function getColor(id) {
        return color_list[id % color_list.length];
    }

    function updateGame() {
        if(timer >= 1800){
            player_won = true;
            game_ended = true;
        }
        
        if(timer < 0 || game_ended)
            update_scene = false;
        else
            update_scene = true;
        
        if(update_scene) {
            for (let i = 0; i < emmiter_list.length; i++) {
            emmiter_list[i].update();
            }
            player.update();
        }
        
        for (let i = 0; i < emmiter_list.length; i++) {
            emmiter_list[i].draw();
        }
    
    }

    function update() {
        if(reload){
            update_scene = true;
            reload = false;
            game_ended = false;
            timer = 1;
            loadData();
            player_lost = false;
            player_won = false;
            player.reload();
            if(game_mode)
                timer = -180;
        }
    
        if(game_mode == false && update_scene == true){
            for (let i = 0; i < emmiter_list.length; i++) {
                emmiter_list[i].update();
                emmiter_list[i].draw();
            }
        } else {
            updateGame();
        }
    
    }

    async function loadFile(path) {
        data = await p.loadJSON(path);
        loadData();
    }

    function loadData() {
        emmiter_list = [];
        for (let i = 0; i < data.length; i++) {
            let referenceBullet = new Bullet({
                x: data[i].bullet_x,
                y: data[i].bullet_y,
                velocity: data[i].bullet_velocity,
                acceleration: data[i].bullet_acceleration,
                angle: data[i].bullet_angle,
                angularVelocity: data[i].bullet_angularVelocity,
                sprite: data[i].bullet_sprite,
                color: data[i].bullet_color,
                dimensions: [data[i].bullet_width,data[i].bullet_height],
                lifeTime: data[i].bullet_lifeTime,
            })
            emmiter_list.push(new BulletEmitter({
                name: data[i].patternName,
                x: data[i].emmiter_x,
                y: data[i].emmiter_y,
                angle: data[i].emmiter_angle,
                angularVelocity: data[i].emmiter_angularVelocity,
                angularAcceleration: data[i].emmiter_angularAcceleration,
                fireRate: data[i].emmiter_fireRate,
                spread: data[i].emmiter_spread,
                bulletsPerShot: data[i].emmiter_bulletsPerShot,
                burstCount: data[i].emmiter_burstCount,
                burstVelocity: data[i].emmiter_burstVelocity,
                burstAcceleration: data[i].emmiter_burstAcceleration,
                referenceBullet: referenceBullet
            }))
        }
    }

    function draw_shape(x,y,shape, angle, color_id, dimensions){
        p.push()
        p.fill(getColor(color_id));
        p.translate(x*imageScale_x,y*imageScale_y);
        p.rotate(p.radians(angle));
        p.scale(imageScale_x * dimensions[0], imageScale_y * dimensions[1])
    
        if(shape == "circle")
            p.circle(0, 0, 1)
        else if (shape == "rect")
            p.rect(-0.5, -0.5, 1, 1);
        else if (shape == "triangle")
            p.triangle(-0.4, -0.6, -0.4, 0.6,1,0)
        p.pop()
    }

    function draw_text(_text,x,y,angle, color_id, dimensions) {
        p.push()
        p.fill(getColor(color_id));
        p.translate(x*imageScale_x,y*imageScale_y);
        p.rotate(p.radians(angle));
        p.scale(imageScale_x * dimensions[0], imageScale_y * dimensions[1])
        p.text(_text,0,0);
        p.pop()
    }

    function draw_ui(){
    //Button
        draw_shape(30,30,"rect",0,0,[24,24]);
        draw_shape(30,30,"rect",0,3,[20,20]);
        if(game_mode == false){
            draw_shape(28,30,"triangle",0,0,[9,12]);
        } else {
            draw_shape(26,30,"rect",0,0,[5,12]);
            draw_shape(34,30,"rect",0,0,[5,12]);
        }

        if(game_mode){
            //Timer
            draw_shape(365,30,"rect",0,0,[34,24]);
            draw_shape(365,30,"rect",0,3,[30,20]);
            let time = 30 - p.floor(timer/60);
            time = time < 0 ? 0 : time;
            draw_text(time,365,36,0,0,[1.5,1.3]);

            //Timer to game start
            if(timer < 0){
                draw_text("GAME STARTS IN",200,290,0,3,[1.5,1.3]);
                draw_text(time-30,200,310,0,3,[1.5,1.3]);
            }
            if(player_lost){
                draw_shape(200,300,"rect",0,0,[104,24]);
                draw_shape(200,300,"rect",0,3,[100,20]);
                draw_text("YOU LOST",200,306,0,0,[1.5,1.3]);
            }
            if(player_won && !player_lost) {
                draw_shape(200,300,"rect",0,0,[174,24]);
                draw_shape(200,300,"rect",0,3,[170,20]);
                draw_text("SPELL CAPTURED",200,306,0,0,[1.5,1.3]);
            }
        }
    }

    p.mousePressed = function(){
        if(p.mouseX > 20 * imageScale_x && p.mouseX < 40 * imageScale_x &&
           p.mouseY > 20 * imageScale_y && p.mouseY < 40 * imageScale_y){
            game_mode = !game_mode;
            reload = true;
        }
    }

    p.windowResized = function () {
        p.resizeCanvas(kontener.clientHeight/r_height*r_width,kontener.clientHeight);
    }

    p.setup = async function () {
        p.createCanvas(r_width, r_height);
        p.describe("Generative pattern generator");
        loadFile("pattern.json");
        player = new Player(10,6, 6,3);
        p.textAlign(p.CENTER);
        p.noStroke();

        kontener = document.getElementById('wykres');
        
        p.resizeCanvas(kontener.clientHeight/r_height*r_width,kontener.clientHeight);
        p.textAlign(p.CENTER);
        //let base = new Bullet({sprite: "triangle", angularVelocity: -0.5})
        //emmiter_1 = new BulletEmitter({
        //  angularVelocity: 0.5,
        //  burstCount: 3,
        //  bulletsPerShot: 10,
        //  burstVelocity: -1,
        //  burstAcceleration: -0.03,
        //  referenceBullet: base,
        //});
    }

    p.draw = function() {
        //resizeCanvas(width + 1, height +1.25);
        imageScale_x = p.width/r_width;
        imageScale_y = p.height/r_height;
        timer += 1;
        
        p.background(color_background);
        update();
        draw_ui();
        player.draw();
    }
}

new p5(szkic, 'wykres'); 