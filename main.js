import { Pane } from 'https://cdn.jsdelivr.net/npm/tweakpane@4.0.3/dist/tweakpane.min.js';
import { create, all } from 'https://esm.sh/mathjs?bundle';
import {FordDomain} from './mobius_math.js';
const math = create(all);

let ford = new FordDomain(math.complex(1/3,0),math.complex(2/3,0));

const levelOptions = {
    options: {
        '0': 0,
        '1': 1,
        '2': 2,
        '3': 3,
        '4': 4,
        '5': 5,
        '6': 6,
        '7': 7,
    },
};

let config = {levels:0,};

const pane = new Pane();
pane.addBinding(config,'levels',levelOptions);

let translations = 5;

const sketch = (p) => {
    let centerPoint;
    let globalScale = 200;
    let clickedPoint = null;
    
    function coordZToCanvasCoord(point){
        return [centerPoint[0] + globalScale*math.re(point),
                centerPoint[1] - globalScale*math.im(point)]
    }

    function canvasCoordToCoordZ(point){
        return math.complex(
            (point[0] - centerPoint[0]) / globalScale,
            -(point[1] - centerPoint[1]) / globalScale
        );
    }
    
    p.setup = () => {
        p.createCanvas(p.windowWidth,p.windowHeight);
        centerPoint = [p.width/2,p.height/2]
    }

    function drawVectors(translation){
        const p0 = coordZToCanvasCoord(math.complex(0,0))
        const p1 = coordZToCanvasCoord(ford.points.p1)
        const p2 = coordZToCanvasCoord(ford.points.p2)
        const p3 = coordZToCanvasCoord(math.complex(1,0))

        p.stroke('blue');
        p.strokeWeight(2);
        p.line(p0[0],p0[1],p1[0],p1[1]);

        p.stroke('red');
        p.strokeWeight(2);
        p.line(p1[0],p1[1],p2[0],p2[1]);

        p.stroke('green');
        p.strokeWeight(2);
        p.line(p2[0],p2[1],p3[0],p3[1]);

        p.stroke('blue');
        p.strokeWeight(10);
        p.point(p1[0],p1[1]);

        p.stroke('red');
        p.strokeWeight(10);
        p.point(p2[0],p2[1]);

        p.stroke('green');
        p.strokeWeight(10);

    }


    p.draw = () => {
        let hovering = false;
        ford.setLevel(config.levels)

        p.clear();

        Object.values(ford.transformations).forEach(trans => {
            const radius = globalScale*trans.radius;
            const center = coordZToCanvasCoord(trans.center);
            const level = trans.level;

            p.colorMode(p.HSB,360,100,100);
            p.noFill();
            p.strokeWeight(2);
            p.stroke((level*40)%360, 100, 100)
            for(let l = -translations; l < translations; l++){
                p.circle(center[0]+l*globalScale,center[1],2*radius);
            }
        });


        for(const [key,value] of Object.entries(ford.points)){
            const zPoint = coordZToCanvasCoord(value);
            if(p.dist(p.mouseX,p.mouseY,zPoint[0],zPoint[1]) < 10){
                hovering = true;
                break;
            }
        }


        drawVectors();


        if(hovering){
            p.cursor('grab');
        }else{
            p.cursor(p.ARROW);
        }


    }

    p.windowResized = () => {
        p.resizeCanvas(p.windowWidth,p.windowHeight)
        centerPoint = [p.width/2,p.height/2]
    }

    p.mousePressed = () => {
        for(const [key,value] of Object.entries(ford.points)){
            const zPoint = coordZToCanvasCoord(value);
            if(p.dist(p.mouseX,p.mouseY,zPoint[0],zPoint[1]) < 10){
                clickedPoint = key;
            }
        }
    }

    p.mouseDragged = () => {
        if(clickedPoint != null){
            const newCoords = canvasCoordToCoordZ([p.mouseX,p.mouseY]);
            ford.updatePoint(clickedPoint,newCoords)
        }
    }

    p.mouseReleased = () => {
        clickedPoint = null;
    }



}
 
new p5(sketch)
