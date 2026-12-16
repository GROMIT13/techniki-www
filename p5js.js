function szkic(p) {
  let kontener;
    p.setup = function () {
    kontener = document.getElementById('wykres');
    p.createCanvas(kontener.clientWidth, 300);
  };

  p.windowResized = function () {
    p.resizeCanvas(kontener.clientWidth, 300);
  };

  p.draw = function () {
    p.background(240);
    p.circle(p.mouseX, p.mouseY, 20);
  };
}

new p5(szkic, 'wykres');