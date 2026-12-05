const r = require("raylib");
const { cards } = require("./cards.js");

const setup = () => {
  const noOfCards = { row: 2, column: 4 };

  const memoryCards = { cards, cardsOpen: 0, state: false };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(910, 630, "Raylib");
  r.SetTargetFPS(60);

  return { memoryCards, noOfCards };
};

const update = (world) => {
  const memoryCards = world.memoryCards;

  if (r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)) {
    const point = r.GetMousePosition();
    updateState(memoryCards, point);
  }
};

const updateState = (memoryCards, point) => {
  if (memoryCards.cardsOpen < 2) {
    for (const card of memoryCards.cards) {
      const {
        rect: { x, y, width, height },
      } = card;

      if (
        point.x <= x + width &&
        point.x >= x &&
        point.y <= y + height &&
        point.y >= y
      ) {
        card.state = !card.state;
        memoryCards.cardsOpen += 1;
        console.log(memoryCards.cardsOpen);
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
