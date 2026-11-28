# React Quiz Arena: Answers

Name: Zedjy Nyphomosino P. Vargas
GitHub username: ZenDem77

## Part B · Predict, then run
Write each answer BEFORE you run the code. Do not change an answer after you run it:
a wrong prediction with a correct explanation of what really happened still earns 1 point.

P1: B, because of App is wrapped under Strictmode
P2: B, because it could not load the questions
P3: A, because Clicking the button dispatches an unknown action type 'strat'
P4: B, because the correct answer index is 1 and B turns green. You earn 10 points.
P5: B, because the Next button receives focus, and no error occurs.
P6: B, because timer unmounts on the finish screen, and React runs its cleanup function to clearInterval.
P7: B, because StrictMode runs a setup-cleanup setup cycle, but the first interval is cleared, so one interval remains and ticks once per real second.
P8: B, because each call to useLocalStorage creates its own state. A new localStorage write does not automatically update the other component until it re-renders and reads it again.
P9: C, because Strict Mode runs each re-render twice, and typing Ana triggers three name-state updates.
P10: B, because Header is outside the provider, so useContext returns the default null, and destructuring difficulty from null throws. Actually: blank page, Console says it cannot read/destructure difficulty of null. Must mention: outside the provider the value is null.

## Part C · Bug hunt
For each bug: what you saw, why it happened, and how you fixed it.

Bug 1: The page rendered completely blank and the Console showed a "Too many re-renders" error. This happened because `onClick={giveBonus()}` called `giveBonus()` immediately during render instead of passing the function reference, triggering `setXp` in an infinite loop. I fixed it by removing the parentheses so it reads `onClick={giveBonus}`.
Bug 2: Typing a single letter into the player name input caused the box to immediately lose focus. This happened because `NameField` was defined inside `PlayerCard`, causing React to treat it as a brand-new component type on every render and unmount/remount the `<input>`. I fixed it by moving `NameField` above `PlayerCard` and passing `name` and `setName` as props.
Bug 3: Clicking "Bonus +5 XP" only added 1 XP instead of 5 XP. This happened because state updates in React are batched using the current render's state snapshot, so `setXp(xp + 1)` evaluated `0 + 1` five times in the loop. I fixed it by using a functional updater (`setXp((x) => x + 1)`) so each iteration reads the latest pending state.
Bug 4: Clicking "Earn a badge" did not show the new badge right away until another render occurred. This happened because `badges.push(...)` mutated the existing array in place and passed the same array reference to `setBadges(badges)`, causing React to skip re-rendering since the reference did not change. I fixed it by creating a new array copy with the spread operator: `setBadges([...badges, 'Badge ' + (badges.length + 1)])`.
Bug 5: Before earning any badges, a lone `0` appeared below the buttons. This happened because `{badges.length && (...)}` short-circuited to `0` when `badges` was empty, and React renders the number `0` directly in JSX. I fixed it by changing the condition to an explicit boolean comparison: `{badges.length > 0 && (...)}`.
