function szkic(p) {
  let kontener;
  let dane = [12, 30, 7, 22, 15,7,14];
  let selected_item = -1;

  p.setup = function () {
    kontener = document.getElementById('wykres');
    p.createCanvas(kontener.clientWidth, 300);
    p.textAlign(p.CENTER);
  };

  p.windowResized = function () {
    p.resizeCanvas(kontener.clientWidth, 300);
  }

  p.keyPressed = function() {
    if(p.key == 'n') {
      dane.push(Math.floor(Math.random() * 40));
    }

    if(p.key == 'u'){
      dane.pop();
    }
  }

  p.mousePressed = function() {
    let bar_width = p.width/(dane.length + 1);
    selected_item = p.floor((p.mouseX-bar_width/2)/bar_width);
  }

  p.draw = function () {
    p.background(240);
    p.fill(30);
    let max_height = p.max(dane);

    for (let i = 0; i < dane.length; i++)
    {
      p.fill(240);
      let pos_x = p.map(i+0.5, 0, dane.length+1, 0, p.width);
      let pos_y = p.map(dane[i], 0, max_height, 0 ,p.height-40);
      p.rect(pos_x, p.height - pos_y, p.width/(dane.length+1),pos_y);
      p.fill(0);
      p.text(dane[i],pos_x + p.width/(dane.length+1)/2, p.height - pos_y - 10);
    }

    if(selected_item == -1)
      return;

    let max_val = dane[selected_item]
    max_id = selected_item;
    let pos_x = p.map(max_id+0.5, 0, dane.length+1, 0, p.width);
    let pox_y = p.map(max_val, 0, max_height, 0, p.height-40);
    p.fill(30);
    p.rect(pos_x, p.height - pox_y, p.width/(dane.length+1),pox_y);
  };
}

new p5(szkic, 'wykres'); 