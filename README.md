This is a repository to show example of react re-rendering because of STATE CHANGE and not PROP CHANGE

As you can see in App.js the decoration component does not have any prop yet, it still get rerender and the console.log run.

If it were to be memoized though, it will only start rerendering when its prop changes.