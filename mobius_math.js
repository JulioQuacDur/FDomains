import { create, all } from 'https://esm.sh/mathjs?bundle';
const math = create(all);
const sqrt = math.sqrt, div = math.divide, mul = math.multiply;
const sub = math.subtract, add = math.add;


export class FordDomain{
    constructor(p1,p2){

        this.points = {"p1":p1,"p2":p2};
        this.zValues = {};
        this.updateZvalues();

        console.log("This are the initial z values:")
        console.log(this.zValues);
        
        this.levels = 0;
        this.transformations = {};
        this.leaves = [];

        this.x, this.y, this.z;

        this.calculate_xyz();
        console.log("These are the xyz values");
        console.log(this.x,this.y,this.z)
        this.updateTransformations();

        console.log(this.transformations);
    }
    
    addLevel(){
        this.levels += 1;
        const previousLeaves = [...this.leaves ];
        this.leaves = [];
        previousLeaves.forEach(
            leaf => {
                const leafMatrix = this.transformations[leaf[0]];
                let l1Matrix;
                let l2Matrix;
                let s1, s2;
                if(leaf[1] == "0"){
                    l1Matrix = this.transformations["1"];
                    l2Matrix = this.transformations["2"];
                    s1 = "1";
                    s2 = "2";
                }else if(leaf[1] == "1"){
                    l1Matrix = this.transformations["2"];
                    l2Matrix = this.transformations["0"];
                    s1 = "2";
                    s2 = "0";
                }else{
                    l1Matrix = this.transformations["0"];
                    l2Matrix = this.transformations["1"];
                    s1 = "0";
                    s2 = "1";
                }
                const newLabel1 = s1.concat(leaf[0],s1);
                const newLabel2 = s2.concat(leaf[0],s2);
                const newMatrix1 = mul(l1Matrix,mul(leafMatrix,l1Matrix));
                const newMatrix2 = mul(l2Matrix,mul(leafMatrix,l2Matrix));
                addTransformation(newLabel1,this.levels,newMatrix1);
                addTransformation(newLabel2,this.levels,newMatrix2);
                this.leaves.push([newLabel1,s1])
                this.leaves.push([newLabel2,s2])
            }
        )
        
    }

    calculate_xyz(){
        const a0 = this.zValues.z1;
        const a1 = this.zValues.z2;
        const a2 = this.zValues.z3;

        this.x = sqrt(div(1,mul(a1,a2)));
        this.y = sqrt(div(1,mul(a2,a0)));
        this.z = sqrt(div(1,mul(a0,a1)));
    }

    calculateInitialMatrices(){
        const I0 = math.matrix(
            [[div(this.z,this.y),div(sub(mul(this.y,this.z),this.x),math.square(this.y))],
             [mul(-1,this.x),div(mul(-1,this.z),this.y)]])
        const I1 = math.matrix(
            [[math.complex(0,0),div(math.complex(-1,0),this.y)],
             [this.y,math.complex(0,0)]])
        const I2 = math.matrix(
            [[div(mul(-1,this.x),this.y),div(sub(mul(this.x,this.y),this.z),math.square(this.y))],
             [mul(-1,this.z),div(this.x,this.y)]])
        
        this.addTransformation("0",0,I0);
        this.addTransformation("1",0,I1);
        this.addTransformation("2",0,I2);

        this.leaves.push(["0","0"]);
        this.leaves.push(["1","1"]);
        this.leaves.push(["2","2"]);

        console.log(this.transformations);
        
    }

    updateTransformations(){
        this.calculateInitialMatrices();
        this.calculateIsometricSpheres();
    }

    calculateIsometricSpheres(){
        Object.values(this.transformations).forEach(trans => {
            console.log(math.size(trans.matrix))
            const c = math.subset(trans.matrix,math.index(1,0));
            const d = math.subset(trans.matrix,math.index(1,1));
            console.log(c);
            console.log(d);
            trans["center"] = mul(-1,div(d,c));
            trans["radius"] = div(1,math.abs(c));
        });
    }

    addTransformation(label,level,matrix){
        this.transformations[label] = {
            "level": level,
            "matrix": matrix
        };
    }

    updatePoint(point,value){
        this.points[point] = value;
        this.updateZvalues();
        this.calculate_xyz();
        this.updateTransformations();
    }

    updateZvalues(){
        this.zValues.z1 = math.subtract(this.points.p1,math.complex(0,0));
        this.zValues.z2 = math.subtract(this.points.p2,this.points.p1);
        this.zValues.z3 = math.subtract(math.complex(1,0),this.points.p2);
    }

}




