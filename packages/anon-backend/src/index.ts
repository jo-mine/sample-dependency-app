import { Hono } from "hono";
import { cors } from "hono/cors";

const app = new Hono()
  .use("*", cors({
    origin: "*",
  }))
  .get("/", (c) => {
    return c.text("Hello Hono!");
  })
  .get("/news", (c) => {
    return c.json({
      news: [
        {
          id: 1,
          title: "News 1",
          content: "This is news 1",
        },
        {
          id: 2,
          title: "News 2",
          content: "This is news 2",
        },
      ],
    });
  });
export type App = typeof app;
export default app;
