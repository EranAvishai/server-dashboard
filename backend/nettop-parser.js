function parseNettopOutput(output) {
  const rows = String(output || "")
    .split(/\r?\n/)
    .map(line => line.split(",").map(field => field.trim()))
    .filter(fields => fields.length >= 3 && /^\d+$/.test(fields[1]) && /^\d+$/.test(fields[2]))
    .map(fields => ({ bytesIn: Number(fields[1]), bytesOut: Number(fields[2]) }));

  if (rows.length < 2) return 0;

  const previous = rows[rows.length - 2];
  const current = rows[rows.length - 1];
  const bytesIn = Math.max(0, current.bytesIn - previous.bytesIn);
  const bytesOut = Math.max(0, current.bytesOut - previous.bytesOut);
  return Number((((bytesIn + bytesOut) * 8) / 1_000_000).toFixed(6));
}

function selectServerPid(listenerOutput, fallbackOutput = "") {
  for (const output of [listenerOutput, fallbackOutput]) {
    const pid = String(output || "").trim().split(/\s+/).find(value => /^\d+$/.test(value));
    if (pid) return pid;
  }
  return null;
}

function hasStreamingTraffic(mbps) {
  const rate = Number(mbps);
  return Number.isFinite(rate) && rate > 0.5;
}

module.exports = { parseNettopOutput, selectServerPid, hasStreamingTraffic };
