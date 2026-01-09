import { create, all } from 'https://esm.sh/mathjs?bundle';
const math = create(all);

function drawArrow(p,base, vec, myColor) {
    p.push();
    p.stroke(myColor);
    p.strokeWeight(3);
    p.fill(myColor);
    p.translate(base.x, base.y);
    p.line(0, 0, vec.x, vec.y);
    p.rotate(vec.heading());
    let arrowSize = 7;
    p.translate(vec.mag() - arrowSize, 0);
    p.triangle(0, arrowSize / 2, 0, -arrowSize / 2, arrowSize, 0);
    p.pop();
}

const points = {
    "p1": math.complex(1/3,0),
    "p2": math.complex(2/3,0)
}

const zvalues = {
    "z1": math.subtract(points.p1,math.complex(0,0)),
    "z2": math.subtract(points.p2,points.p1),
    "z3": math.subtract(points.p2,math.complex(1,0))
}



function updateZvalues(){
    zvalues.z1 = math.subtract(points.p1,math.complex(0,0));
    zvalues.z2 = math.subtract(points.p2,points.p1);
    zvalues.z3 = math.subtract(points.p2,math.complex(1,0))
}


const sketch = (p) => {
    let centerPoint;
    let globalScale = 100;
    let clickedPoint = null;
    
    function coordZToCanvasCoord(point){
        return [centerPoint[0] + globalScale*math.re(point),
                centerPoint[1] - globalScale*math.im(point)]
    }

    function canvasCoordToCoordZ(point){
        return [
            (point[0] - centerPoint[0]) / globalScale,
            -(point[1] - centerPoint[1]) / globalScale
        ];
    }

    
    p.setup = () => {
        p.createCanvas(p.windowWidth,p.windowHeight);
        centerPoint = [p.width/2,p.height/2]
    }



    function drawVectors(){
        let p1 = coordZToCanvasCoord(points.p1)
        let p2 = coordZToCanvasCoord(points.p2)
        let p3 = coordZToCanvasCoord(math.complex(1,0))

        let p0v = p.createVector(centerPoint[0],centerPoint[1])
        let p1v = p.createVector(p1[0],p1[1])
        let p2v = p.createVector(p2[0],p2[1])

        let v1 = p.createVector(p1[0]-centerPoint[0],p1[1]-centerPoint[1]);
        let v2 = p.createVector(p2[0]-p1[0],p2[1]-p1[1])
        let v3 = p.createVector(p3[0]-p2[0],p3[1]-p2[1])

        drawArrow(p,p0v,v1,'blue');
        drawArrow(p,p1v,v2,'red');
        drawArrow(p,p2v,v3,'green');
    }


    p.draw = () => {
        p.clear()
        drawVectors();
    }

    p.windowResized = () => {
        p.resizeCanvas(p.windowWidth,p.windowHeight)
        centerPoint = [p.width/2,p.height/2]
    }

    p.mousePressed = () => {}

    p.mouseDragged = () => {}

    p.mouseReleased = () => {}



}
 
new p5(sketch)

