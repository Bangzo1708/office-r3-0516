// The Office One-Liner Open — three candidate jokes, drafted fresh:
//
// Candidate 1:
// "My March review said 'exceeds expectations.' By June I'd trained my
//  replacement, handed him my passwords, and been thanked with a pizza
//  party for my 'team flexibility.'"
//
// Candidate 2:
// "I asked for a raise after 2 years and 11,400 unread emails; HR offered
//  a resilience webinar and a mug that says 'World's Okayest Employee.'"
//
// Candidate 3:
// "Our open-plan office has 14 desks, 1 broken printer, and a 'quiet room'
//  permanently booked by a manager who calls it his second office — for focus."
//
// Selection criteria, applied explicitly:
// - Most squarely on the brief (working life, not a generic pun): all three
//   qualify, but Candidate 1 is unmistakably office life — reviews, training
//   a replacement, and the pizza-party thank-you.
// - Most original punchline: Candidate 2's mug is a stock gag and Candidate
//   3's quiet-room twist is familiar; Candidate 1 earns its twist because
//   the praise in March is re-read, by June, as the setup for being replaced,
//   and "team flexibility" lands as the verdict on both receipts.
// - Most memorable at first glance: Candidate 1 pairs two concrete dates
//   (March / June) and two concrete proofs (the review quote, the pizza
//   party), then closes with a verdict instead of a generic joke.
// Winner: Candidate 1.

import { writeFileSync } from "node:fs";
import { join } from "node:path";

// Final polish after re-reading aloud: "client list" is the concrete thing
// you actually hand over, and "got thanked" sounds like a real coworker
// telling it, where "been thanked" read like a press release.
const entry =
  "My March review said 'exceeds expectations.' By June I'd trained my replacement, handed him my client list, and got thanked with a pizza party for my 'team flexibility.'";

if (entry.length < 1 || entry.length > 280) {
  throw new Error(`Entry must be 1-280 characters, got ${entry.length}`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
console.log(`(${entry.length} characters)`);
