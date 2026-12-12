const SELECTION_SCREENS = {
  getSelection: function(param) {
    let choice = {
      cover: document.getElementById("cover-screen"),
      page: document.getElementById("page-screen"),
    }

    return choice[param];
  },
  activateScreen: function(param) {
    let coverScreen = this.getSelection("cover");
    let pageScreen = this.getSelection("page");
    
    if (param === "cover") {
      pageScreen.classList.toggle("inactive");
    } else {
      coverScreen.classList.toggle("inactive");
      pageScreen.classList.toggle("inactive");
      PAGE_OPTIONS_MENU.initialize();
    }
  },
}

const COVER_OPTIONS_MENU = {
  colorPage: true,
  getSelection: function(param) {
    let choice = {
      h2: document.getElementById("cover-options-message"),
      div: document.getElementById("cover-options"),
      button: document.getElementById("cover-options-proceed-button"),
    }

    return choice[param];
  },
  createGrid: function() {
    for (let i = 0; i < 12; i++) {
      let box = document.createElement("div");
      let name = document.createElement("h3");
      let button = document.createElement("button");
      let image = document.createElement("img");
    
      this.getSelection("div").appendChild(box);
      box.appendChild(name);
      box.appendChild(button);
      button.appendChild(image);
    }
  },
  addButtonFunctionality: function() {

    //adds functionality to back button
    let backButton = document.getElementById("back-button");

    backButton.addEventListener("click", function() {
      window.location.href = "./../../index.html";
    });

    //adds functionality to proceed button 
    this.getSelection("button").addEventListener("click", changePage);

    function changePage() {
      if (COVER_OPTIONS_MENU.colorPage) {
        COVER_OPTIONS_MENU.displayPage("animal")
      } else {
        if (PAGE_OPTIONS_MENU.animal === "Tiger") {
          alert("Make sure to choose an animal before reading");
        } else {
          let bookColor = document.getElementById("cover-image").classList
          let bookBorder = document.getElementsByClassName("book-border");
          let pageCenter = document.getElementById("page-center");
        
          for (let i = 0; i < 4; i++) {
            bookBorder[i].classList.add(bookColor);
          }
       
          if (bookColor.value === "red" || bookColor.value === "green") {
            pageCenter.style.borderLeft = `1rem solid dark${bookColor.value}`;
            pageCenter.style.borderRight = `1rem solid dark${bookColor.value}`;
          } else if (bookColor.value === "pink") {
            pageCenter.style.borderLeft = `1rem solid hsl(318, 37%, 50%)`;
            pageCenter.style.borderRight = `1rem solid hsl(318, 37%, 50%)`;
          } else if (bookColor.value === "orange") {
            pageCenter.style.borderLeft = `1rem solid hsl(27, 83%, 39%)`;
            pageCenter.style.borderRight = `1rem solid hsl(27, 83%, 39%)`;
          } else if (bookColor.value === "yellow") {
            pageCenter.style.borderLeft = `1rem solid hsl(44, 51%, 47%)`;
            pageCenter.style.borderRight = `1rem solid hsl(44, 51%, 47%)`;
          } else if (bookColor.value === "blue") {
            pageCenter.style.borderLeft = `1rem solid hsl(198, 100%, 27%)`;
            pageCenter.style.borderRight = `1rem solid hsl(198, 100%, 27%)`;
          } else if (bookColor.value === "indigo") {
            pageCenter.style.borderLeft = `1rem solid hsl(249, 58%, 37%)`;
            pageCenter.style.borderRight = `1rem solid hsl(249, 58%, 37%)`;
          } else if (bookColor.value === "purple") {
            pageCenter.style.borderLeft = `1rem solid hsl(290, 36%, 35%)`;
            pageCenter.style.borderRight = `1rem solid hsl(290, 36%, 35%)`;
          } else if (bookColor.value === "white") {
            pageCenter.style.borderLeft = `1rem solid hsl(0, 0%, 75%)`;
            pageCenter.style.borderRight = `1rem solid hsl(0, 0%, 75%)`;
          } else if (bookColor.value === "grey") {
            pageCenter.style.borderLeft = `1rem solid hsl(0, 0%, 30%)`;
            pageCenter.style.borderRight = `1rem solid hsl(0, 0%, 30%)`;
          } else if (bookColor.value === "black") {
            pageCenter.style.borderLeft = `1rem solid hsl(0, 0%, 0%)`;
            pageCenter.style.borderRight = `1rem solid hsl(0, 0%, 0%)`;
          } else if (bookColor.value === "brown") {
            pageCenter.style.borderLeft = `1rem solid hsl(21, 47%, 29%)`;
            pageCenter.style.borderRight = `1rem solid hsl(21, 47%, 29%)`;
          } 
  
          SELECTION_SCREENS.activateScreen("page");
        }
      }

      COVER_OPTIONS_MENU.colorPage = false;
    }

    //adds functionality to options buttons

    let options = this.getSelection("div").children;
    let book = document.getElementById("closed-book-container").firstElementChild;

    for (let i = 0; i < 12; i++) {
      options[i].lastElementChild.addEventListener("click", changeImage); 
    }

    function changeImage() {
      let selection = this.parentElement.firstElementChild.textContent;

      if (COVER_OPTIONS_MENU.colorPage) {
        book.setAttribute("class", selection);
      } else {
        let animalImage = document.getElementById("cover-animal-image");
        animalImage.setAttribute("src", `./img/cover/${selection}.png`);
        PAGE_OPTIONS_MENU.animal = `${selection}`;
      }
    }
  },
  displayPage: function(param) {
    this.displayMessage(param);
    this.displayOptions(param);
    this.displayButtonText(param);
  },
  displayMessage: function(param) {
    let choice = {
      color: "What color will the book be?",
      animal: "Who will the book be about?",
    }
  
    this.getSelection("h2").textContent = choice[param];
  },
  displayOptions: function(param) {
    let choice = {
      color: ["pink", "red", "orange", "yellow", "green", "blue", "indigo", "purple", "white", "grey", "black", "brown"],
      animal: ["Cat", "Dog", "Fish", "Hedgehog", "Chicken", "Guinea", "Bee", "Spider", "Turtle", "Raccoon", "Donkey", "Deer"],
    }

    let options = this.getSelection("div").children;

    for (let i = 0; i < 12; i++) {
      options[i].firstElementChild.textContent = choice[param][i]; //labels each button
    }

    for (let i = 0; i < 12; i++) {
      options[i].lastElementChild.firstElementChild.src = `./img/cover/${choice[param][i]}.png`; //decorates each button
    }
  },
  displayButtonText: function(param) {
    let choice = {
      color: "Proceed",
      animal: "Ready to write!",
    }

    this.getSelection("button").textContent = choice[param];
  },
}

const PAGE_OPTIONS_MENU = {
  weather: ["bright, clear", "cloudy, grey", "cold, snowy", "dark, stormy"],
  time: ["morning", "afternoon", "evening", "night"],
  setting: ["city", "countryside", "jungle", "desert"],
  animal: "Tiger",
  destination: ["park", "pool", "library", "movies"],
  item: ["flowers", "rocks", "bugs", "birds"],
  initialize: function() {
    PAGE_OPTIONS_MENU.addButtonFunctionality();
    PAGE_OPTIONS_MENU.updateAnimal();
  },
  updateAnimal: function() {
    let animalSpan = document.getElementById("story-animal");
    animalSpan.textContent = PAGE_OPTIONS_MENU.animal;
  },
  addButtonFunctionality: function() {
    let storyButtons = document.getElementsByClassName("story-button");
    for (let i = 0; i < storyButtons.length; i++) {
      storyButtons[i].addEventListener("click", PAGE_OPTIONS_MENU.displayStoryOptions);
    }

    let pageProceedButton = document.getElementById("page-options-proceed-button");
    pageProceedButton.addEventListener("click", function() {
      //hide page options screen
      let storyContainer = document.getElementById("story-container");
      let pageOptionsContainer = document.getElementById("page-options-container");
      storyContainer.classList.add("inactive");
      pageOptionsContainer.classList.add("inactive")
      this.classList.add("inactive");

      //change background image
      let pageScreen = document.getElementById("page-screen");

      let weather = document.getElementById("story-weather").textContent.split(", ").join("-");
      let time = document.getElementById("story-time").textContent;
      let location = document.getElementById("story-setting").textContent;

      let chosenSetting = weather + "-" + time + "-" + location;
      let URL1 = "url(";
      let URL2 = `./img/game/${chosenSetting}.jpg`
      let URL3 = ")"

      pageScreen.style.backgroundImage= URL1 + URL2 + URL3;

      //create game board
      GAME.createBoard();
    })
  },
  displayStoryOptions: function() {
    let selectedButton = this;
    let selectedButtonName = this.getAttribute("id").split("-");
    let pageOptionsContainer = document.getElementById("page-options-container");

    if (pageOptionsContainer.firstChild) {
      for (let i = 0; i < 4; i++) {
        pageOptionsContainer.removeChild(pageOptionsContainer.firstChild);
      }
    }

    for (let i = 0; i < 4; i++) {
      let optionName = PAGE_OPTIONS_MENU[selectedButtonName[1]][i];
      let optionFileName = optionName.split(", ").join("-");

      let box = document.createElement("div");
      let name = document.createElement("h3");
      let button = document.createElement("button");
      let image = document.createElement("img");

      name.textContent = optionName;
      image.src = `./img/page/${optionFileName}.png`

      button.addEventListener("click", function() {
        selectedButton.textContent = optionName;
      })
    
      pageOptionsContainer.appendChild(box);
      box.appendChild(name);
      box.appendChild(button);
      button.appendChild(image);
    }
  }
}

const GAME = {
  gameStarted: false,
  declareValues: function() {
    this.destinationReached = false;

    //time of day
    this.timeSelection = document.getElementById("story-time").textContent;

    //animal
    this.animal = {};
    this.animal.selection = document.getElementById("story-animal").textContent;
    this.animal.x = 0;
    this.animal.y = 350;
    this.animal.velocityX = 0;
    this.animal.velocityY = 0;
    this.animal.width = 50;
    this.animal.height = 50;
    this.animal.image = new Image();
    this.animal.image.src = `./img/game/animals/${this.animal.selection}.png`

    //destination
    this.destination = {};
    this.destination.selection = document.getElementById("story-destination").textContent;
    this.destination.x = 600;
    this.destination.y = Math.floor(Math.random() * 13) * 50;
    this.destination.width = 150;
    this.destination.height = 150;
    this.destination.image = new Image();
    this.destination.image.src = `./img/page/${this.destination.selection}.png`

    //items
    this.itemSelection = document.getElementById("story-item").textContent;
    this.itemCount = 7;
    this.items = [];
    for (let i = 0; i < this.itemCount; i++) {
      this.items[i] = {};
      this.items[i].x = (Math.floor(Math.random() * 11) * 50) + 50;
      this.items[i].y = (Math.floor(Math.random() * 14) * 50);
      this.items[i].velocityX = 0;
      this.items[i].velocityY = 0;
      this.items[i].width = 50;
      this.items[i].height = 50;
      this.items[i].image = new Image();
      this.items[i].image.src = `./img/game/items/${this.itemSelection}_${i + 1}.png`;
    }

    //board
    this.board = document.getElementById("game-board");
    this.board.rowCount = 15;
    this.board.columnCount = 15;
    this.board.tileSize = 50;
    this.board.width = this.board.columnCount * this.board.tileSize;
    this.board.height = this.board.rowCount * this.board.tileSize;
    this.context = this.board.getContext("2d");

    this.currentDirection = "none";
  },
  makeGamepadFunctional: function() {
    const upButton = document.getElementById("up");
    const leftButton = document.getElementById("left");
    const rightButton = document.getElementById("right");
    const downButton = document.getElementById("down");

    upButton.addEventListener("pointerdown", go);
    leftButton.addEventListener("pointerdown", go);
    rightButton.addEventListener("pointerdown", go);
    downButton.addEventListener("pointerdown", go);

    function go(e) {
      let direction = e.currentTarget.id;
      GAME.updateVelocity(direction);
    }

    upButton.addEventListener("pointerup", GAME.stopAnimal);
    leftButton.addEventListener("pointerup", GAME.stopAnimal);
    rightButton.addEventListener("pointerup", GAME.stopAnimal);
    downButton.addEventListener("pointerup", GAME.stopAnimal);
    upButton.addEventListener("pointerleave", GAME.stopAnimal);
    leftButton.addEventListener("pointerleave", GAME.stopAnimal);
    rightButton.addEventListener("pointerleave", GAME.stopAnimal);
    downButton.addEventListener("pointerleave", GAME.stopAnimal);

    //prevent right-clicking on browser touchpad
    document.addEventListener('contextmenu', preventRightClick);

    function preventRightClick(e) {
      if (e.pointerType === "touch") {
        e.preventDefault()
      }
    }
  },
  makeDialogButtonsFunctional: function() {
    let newButton = document.getElementById("new-story");
    let exploreButton = document.getElementById("keep-exploring");

    newButton.addEventListener("click", e => location.reload());
    exploreButton.addEventListener("click", e => document.getElementById("completion-message").close());
  },
  createBoard: function() {
    //change page-center positioning to center board
    let pageCenter = document.getElementById("page-center");
    pageCenter.style.justifyContent = "center";

    //create board canvas
    let gameContainer = document.getElementById("game-container");
    
    let newBoard = document.createElement("canvas");
    newBoard.setAttribute("id", "game-board");
    newBoard.style.border = "1px solid white";
    gameContainer.appendChild(newBoard);

    //declare event listeners and values
    document.addEventListener("keydown", this.moveAnimal);
    document.addEventListener("keyup", this.stopAnimal);
    this.makeGamepadFunctional();
    this.makeDialogButtonsFunctional();
    this.declareValues();

    this.board.style.backgroundColor = "hsla(0, 0%, 100%, 0.5)";
    document.getElementById("gamepad").classList.toggle("inactive");

    this.update();
  },
  update: function() {
    GAME.move();
    GAME.draw();
    setTimeout(GAME.update, 50);
  },
  draw: function() {
    this.context.clearRect(0, 0, this.board.width, this.board.height);

    this.context.drawImage(this.animal.image, this.animal.x, this.animal.y, this.animal.width, this.animal.height);
    this.context.drawImage(this.destination.image, this.destination.x, this.destination.y, this.destination.width, this.destination.height);
    for (let i = 0; i < this.itemCount; i++) {
      this.context.drawImage(this.items[i].image, this.items[i].x, this.items[i].y, this.items[i].width, this.items[i].height);
    }
  },
  move: function() {
    this.animal.x += this.animal.velocityX;
    this.animal.y += this.animal.velocityY;

    //check animal and wall collisions
    if (this.animal.x < 0 || this.animal.x > this.board.width - 50 ) {
      this.animal.x -= this.animal.velocityX;
    }

    if (this.animal.y < 0 || this.animal.y > this.board.height - 50) {
      this.animal.y -= this.animal.velocityY;
    }

    //check animal + item collision
    for (let i = 0; i < this.itemCount; i++) {
      if (this.collision(this.animal, this.items[i])) {
        this.animal.x -= this.animal.velocityX;
        this.animal.y -= this.animal.velocityY;
      }
    }

    //check item + item collision

    //prevent items from landing on top of each other
    if (!this.gameStarted) {
      for (let i = 0; i < this.itemCount - 1; i++) { 
        for (let z = i + 1; z < this.itemCount; z++) {
          if (this.collision(this.items[i], this.items[z])) {
            console.log(this.collision(this.items[i], this.items[z]))
            this.items[i].x = (Math.floor(Math.random() * 11) * 50) + 50;
            this.items[i].y = (Math.floor(Math.random() * 14) * 50) + 50;
          }
        }
      }
    }

    //check animal +  destination collision
    if (!this.destinationReached) {
      if (this.collision(this.animal, this.destination)) {
        this.destinationReached = true;

        //stop animal
        this.animal.x -= this.animal.velocityX;
        this.animal.y -= this.animal.velocityY;

        //celebratory fireworks

        //prompt message
        document.getElementById("completion-message").classList.add(`${this.timeSelection}`);
        document.getElementById("completion-message").showModal();
      }
    }
  },
  moveAnimal: function(e) {
    if (e.code === "ArrowUp" || e.code === "KeyW") {
      GAME.updateVelocity("up");
      GAME.currentDirection = "up";
    } else if (e.code === "ArrowDown" || e.code === "KeyS") {
      GAME.updateVelocity("down");
      GAME.currentDirection = "down";
    } else if (e.code === "ArrowLeft" || e.code === "KeyA") {
      GAME.updateVelocity("left");
      GAME.currentDirection = "left";
    } else if (e.code === "ArrowRight" || e.code === "KeyD") {
      GAME.updateVelocity("right");
      GAME.currentDirection = "right";
    } 
  },
  stopAnimal: function(e) {
    console.log(e.code.split("row")[1].toLowerCase());
    console.log(GAME.currentDirection);
    if (e.code.split("row")[1].toLowerCase() === GAME.currentDirection) {
      GAME.animal.velocityX = 0;
      GAME.animal.velocityY = 0;
    }
  },
  updateVelocity: function(direction) {
    this.gameStarted = true;

    if (direction === "up") {
      this.animal.velocityX = 0;
      this.animal.velocityY = -this.board.tileSize/4;
    } else if (direction === "down") {
      this.animal.velocityX = 0;
      this.animal.velocityY = this.board.tileSize/4;
    } else if (direction === "left") {
      this.animal.velocityX = -this.board.tileSize/4;
      this.animal.velocityY = 0;
    } else if (direction === "right") {
      this.animal.velocityX = this.board.tileSize/4;
      this.animal.velocityY = 0;
    } 
  },
  collision: function(a, b) {
    return a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y;
  }
}

SELECTION_SCREENS.activateScreen("cover"); 
COVER_OPTIONS_MENU.createGrid();
COVER_OPTIONS_MENU.addButtonFunctionality();
COVER_OPTIONS_MENU.displayPage("color");


   /*
    next steps:
    -increase number of items to match rocks (35)

    -allow player to push items
    -prevent collisions between items
    -create different behaviors depending upon item

    -improve lag on animal movement
    */