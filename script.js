const displayer = document.getElementById("displayer");
        const choose = document.getElementById("choose"); 
        const lenContainer= document.getElementById("lenContainer");
        const widContainer = document.getElementById("widContainer");
        const heiContainer= document.getElementById("heiContainer");
        const label1 = document.getElementById ("label1");
        let area;
        const PI= Math.PI;
        let length = document.getElementById ("length");
        let width = document.getElementById ("width");
        let height = document.getElementById ("height");
        
         function select(){
            widContainer.style.display = "block";
            heiContainer.style.display = "block";
            lenContainer.style.display = "block";
            label1.textContent = "Enter the length: ";
            if (choose.value == "rectangle"){ 
                heiContainer.style.display = "none";
            }
            else if (choose.value == "triangle"){
                    widContainer.style.display = "none";
                    label1.textContent = "Enter the base: ";       
            }  
            else if (choose.value == "square"){
               widContainer.style.display = "none";
               heiContainer.style.display = "none";
            }
            else if (choose.value == "circle"){
                widContainer.style.display = "none";
                heiContainer.style.display = "none";
                label1.textContent ="Enter the radius: " ;
            }
        }
        
         function calculate(){
            let len = Number(length.value);
            let wid = Number(width.value);
            let hei = Number(height.value);
            if (choose.value == "select"){
                window.alert("you must choose one of the object's shapes.");
                displayer.textContent = "Area Calculator";
                return;
            }
            if (choose.value == "rectangle" && len>=0 && wid>=0){
                area = len * wid;
            }
            if (choose.value == "triangle" && len>=0 && hei>=0){
                area = 1/2 * len * hei;
            }
            if (choose.value == "square" && len>=0){
                area = len ** 2;
            }
            if (choose.value == "circle" && len>=0){
                area = PI * (len ** 2);
            } 
            if(wid < 0 || len < 0 || hei < 0){
                window.alert( "values must be greater than or equal to zero.")
            } 
            displayer.textContent= Math.round(area*1000)/1000;
        }