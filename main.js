const r = require("raylib");
const { cards } = require("./cards.js");

const setup = () => {
  const memoryCards = { cards, cardsOpen: 0, state: false, openedCards: [] };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(910, 630, "Raylib");
  r.SetTargetFPS(60);

  return { memoryCards, time: 0 };
};

const isInside = (card, point) => {
  const {
    rect: { x, y, width, height },
  } = card;

  return (
    point.x <= x + width &&
    point.x >= x &&
    point.y <= y + height &&
    point.y >= y
  );
};

const update = (world) => {
  const memoryCards = world.memoryCards;

  if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
    const point = r.GetMousePosition();
    updateState(memoryCards, point);
  }
  isEqual(world);
};

const isEqual = (world) => {
  const memoryCards = world.memoryCards;

  if (memoryCards.cardsOpen === 2) {
    world.time += r.GetFrameTime();
    if (world.time > 2) {
      if (
        memoryCards.openedCards[0].color !== memoryCards.openedCards[1].color
      ) {
        memoryCards.openedCards[0].state = false;
        memoryCards.openedCards[1].state = false;
      }
      memoryCards.openedCards = [];
      memoryCards.cardsOpen = 0;
      world.time = 0;
    }
  }
};

const updateState = (memoryCards, point) => {
  if (memoryCards.cardsOpen < 2) {
    for (const card of memoryCards.cards) {
      if (isInside(card, point)) {
        card.state = true;
        memoryCards.cardsOpen += 1;
        memoryCards.openedCards.push(card);
      }
    }
  }
};

const drawRectangle = ({ cards }) => {
  for (const card of cards) {
    const { state, rect, roundness, sectors } = card;
    if (state) {
      r.DrawRectangleRounded(rect, roundness, sectors, r.RED);
      r.DrawCircle(
        rect.x + rect.width / 2,
        rect.y + rect.height / 2,
        10,
        r.BLACK,
      );
    } else {
      r.DrawRectangleRounded(rect, roundness, sectors, r.BLUE);
    }
  }
};

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);
  drawRectangle(world.memoryCards, world.noOfCards);
  r.EndDrawing();
};

const loop = (world) => {
  while (!r.WindowShouldClose()) {
    draw(world);
    update(world);
  }
};

const teardown = () => {
  r.CloseWindow();
};

const main = () => {
  world = setup();
  loop(world);
  teardown();
};

main();
