const assert = require("node:assert/strict");
const test = require("node:test");
const { parseNettopOutput, selectServerPid } = require("../nettop-parser");

test("computes Mbps from the difference between nettop byte counters", () => {
  const output = [
    ",bytes_in,bytes_out,",
    "node.2573,9659812,152304610,",
    ",bytes_in,bytes_out,",
    "node.2573,9663876,152699982,",
  ].join("\n");

  assert.equal(parseNettopOutput(output), 3.195488);
});

test("selects the PID owning the Stremio streaming listener", () => {
  assert.equal(selectServerPid("2573\n", "625\n"), "2573");
});
