# Example 1: The four parts of a prompt

The same prompt, with each part labelled.

```text
[INSTRUCTIONS]  Explain the code below to a beginner and suggest one improvement.

[CONTEXT]       I am learning React. I know JavaScript functions and arrays.

[INPUT DATA]    <code>
                function Greeting({ name }) {
                  return <h1>Hello {name}</h1>;
                }
                </code>

[OUTPUT FORMAT] Answer in two short sections: "What it does" and "One improvement".
                Keep it under 100 words.
```

Without the labels, ready to paste:

```text
Explain the code below to a beginner and suggest one improvement.
I am learning React. I know JavaScript functions and arrays.

<code>
function Greeting({ name }) {
  return <h1>Hello {name}</h1>;
}
</code>

Answer in two short sections: "What it does" and "One improvement". Keep it under 100 words.
```

**Try it:** remove one part at a time (for example the format line) and compare the answers.
