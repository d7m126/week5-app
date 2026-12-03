import kaplay from "kaplay";
kaplay();
const k = kaplay(
  {
   
  }
);

// loadSprite("1", "src/assets/puzzle_piece-1.png");
// loadSprite("2", "src/assets/puzzle_piece-2.png");
// loadSprite("3", "src/assets/puzzle_piece-3.png");
// loadSprite("4", "src/assets/puzzle_piece-4.png");
// loadSprite("5", "src/assets/puzzle_piece-5.png");
// loadSprite("6", "src/assets/puzzle_piece-6.png");
// loadSprite("7", "src/assets/puzzle_piece-7.png");
// loadSprite("8", "src/assets/puzzle_piece-8.png");
// loadSprite("9", "src/assets/puzzle_piece-9.png");
// loadSprite("10", "src/assets/puzzle_piece-10.png");
// loadSprite("11", "src/assets/puzzle_piece-11.png");
// loadSprite("12", "src/assets/puzzle_piece-12.png");
// loadSprite("13", "src/assets/puzzle_piece-13.png");
// loadSprite("14", "src/assets/puzzle_piece-14.png");
// loadSprite("15", "src/assets/puzzle_piece-15.png");
// loadSprite("16", "src/assets/puzzle_piece-16.png");
// loadSprite("17", "src/assets/puzzle_piece-17.png");
// loadSprite("18", "src/assets/puzzle_piece-18.png");
// loadSprite("19", "src/assets/puzzle_piece-19.png");
// loadSprite("20", "src/assets/puzzle_piece-20.png");
// loadSprite("21", "src/assets/puzzle_piece-21.png");
// loadSprite("22", "src/assets/puzzle_piece-22.png");
// loadSprite("23", "src/assets/puzzle_piece-23.png");
// loadSprite("0", "src/assets/puzzle_piece-0.png");
add([])
// bg layer
layers(["bg","ui"], "ui");

scene("start", ()=> {
add([
    rect(width(), height()),
    layer("bg"),
    color(rgb(0, 0, 0)),
     opacity(0.3)
])

// bg layer



// ui layer




let curDraggin = null;

// A custom component for handling drag & drop behavior
function drag() {
    // The displacement between object pos and mouse pos
    let offset = vec2(0);

    return {
        // Name of the component
        id: "drag",
        // This component requires the "pos" and "area" component to work
        require: ["pos", "area"],
        pick() {
            // Set the current global dragged object to this
            curDraggin = this;
            offset = mousePos().sub(this.pos);
            this.trigger("drag");
        },
        // "update" is a lifecycle method gets called every frame the obj is in scene
        update() {
            if (curDraggin === this) {
                this.pos = mousePos().sub(offset);
                this.trigger("dragUpdate");
            }
        },
        onDrag(action) {
            return this.on("drag", action);
        },
        onDragUpdate(action) {
            return this.on("dragUpdate", action);
        },
        onDragEnd(action) {
            return this.on("dragEnd", action);
        },
    };
}

// Check if someone is picked
onMousePress(() => {
    if (curDraggin) {
        return;
    }

    // Loop all "bean"s in reverse, so we pick the one that is on top
    for (const obj of get("drag").reverse()) {
        // If mouse is pressed and mouse position is inside, we pick
        if (obj.isHovering()) {
            obj.pick();
            break;
        }
    }
});

// Drop whatever is dragged on mouse release
onMouseRelease(() => {
    if (curDraggin) {
        curDraggin.trigger("dragEnd");
        curDraggin = null;
    }
});

// Reset cursor to default at frame start for easier cursor management
onUpdate(() => setCursor("default"));



// for (let i = 1; i <= 24; i++) {
//     loadSprite(`${i}`, `src/assets/puzzle_piece-${i}.png`);

//    const piece =  k.add([
//         k.sprite(`${i}`),
//         k.scale(0.4),
        
//         k.pos(((i - 1) % 6) * 80, Math.floor((i - 1) / 6) * 80),
//         drag(),
//        area({ cursor: "pointer" }),

//     ]);
//     piece.onDrag(() => {
//         // Remove the object and re-add it, so it'll be drawn on top
//         readd(piece);
//     });

//     piece.onDragUpdate(() => {
//         setCursor("move");
//     });

// }
const posarray = [
  {num : 101, x : 428 , y : 201},
  {num : 102, x : 428 , y : 281},
  {num : 103, x : 428 , y : 382},
  {num : 104, x : 428 , y : 508},
  {num : 105, x : 530 , y : 200},
  {num : 106, x : 507 , y : 302},
  {num : 107, x : 530 , y : 382},
  {num : 108, x : 508 , y : 485},
  {num : 109, x : 633 , y : 201},
  {num : 1010, x : 633 , y : 280},
  {num : 1011, x : 633 , y : 405},
  {num : 1012, x : 633 , y : 507},
  {num : 1013, x : 735 , y : 200},
  {num : 1014, x : 735 , y : 280},
  {num : 1015, x : 713 , y : 383},
  {num : 1016, x : 715 , y : 507},
  {num : 1017, x : 837 , y : 200},
  {num : 1018, x : 837 , y : 280},
  {num : 1019, x : 837 , y : 382},
  {num : 1020, x : 815 , y : 485},
  {num : 1021, x : 940 , y : 200},
  {num : 1022, x : 917 , y : 302},
  {num : 1023, x : 917 , y : 383},
  {num : 1024, x : 940 , y : 508},
]

let completedp = 1;
for (let i = 1; i <= 24; i++) {
    loadSprite(`${i}`, `src/assets/puzzle_piece-${i}.png`);

   const piece =  k.add([
        k.sprite(`${i}`),
        k.color(rgb(139, 139, 139)),
        k.scale(0.4),
        
        k.pos(posarray[i-1].x,posarray[i-1].y),
       area({ cursor: "pointer" }),
       
    `here ${i}`
    ]);console.log(piece.pos),
    


   
piece.onCollide(`here ${i+100}`, (a) => {
      debug.log(completedp ++);
      piece.onHover(() => {
      piece.color = rgb(30, 202, 96);})
      piece.onHoverEnd(() => {
      piece.color = rgb(190, 189, 189);})
      
      if(completedp > 2 ){go("win");}

});
piece.onCollideEnd(`here ${i+100}`, (a) => {
      debug.log(completedp -- );
      piece.onHover(() => {
      piece.color = rgb(110, 109, 109);})
      piece.onHoverEnd(() => {
      piece.color = rgb(110, 109, 109);})
      
});

      
}




for (let i = 1; i <= 24; i++) {
    loadSprite(`${i+100}`, `src/assets/puzzle_piece-${i}.png`);

   const placepiece =  k.add([
        k.sprite(`${100+i}`),
   
        k.scale(0.4),
        k.pos((i - 1) % 1* 100,Math.floor((i - 1) / 2)* 50),
        drag(),
       
       area({ isSensor: true }),
       
      `here ${i+100}`
    ]);console.log(i)
    
    placepiece.onDrag(() => {
        // Remove the object and re-add it, so it'll be drawn on top
        readd(placepiece);
    });

    placepiece.onDragUpdate(() => {
        setCursor("move");
    });

}

});go("start");


scene("win", () => {
  loadSprite("background", "src/assets/Group 1-2.png")

  add(
  [sprite("background"),k.pos(420,201),k.scale(0.4)]) 
  add([
        text(`You have completed the puzzle`, {
            width: width(),
        }),
        pos(410,80),
    ]);
    add([
        text(`Press any key to play again`, {
            width: width(),
        }),
        pos(430,644),
    ]);
add([
    rect(width(), height()),
    layer("bg"),
    color(rgb(0, 0, 0)),
     opacity(0.9)
])




    onKeyPress(()=>{go("start")});
});
