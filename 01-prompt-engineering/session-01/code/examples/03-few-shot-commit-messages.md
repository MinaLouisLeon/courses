# Example 3: Zero-shot vs few-shot

## Zero-shot

```text
Write a commit message for this change:
added an empty state to the search results page
```

Typical answer: a long sentence or a paragraph, in the model's own style.

## Few-shot

```text
Write a commit message for the change below. Follow the format of the examples exactly.

Change: added a loading spinner to the product list
Commit: feat(products): show spinner while products load

Change: fixed the cart total ignoring discounts
Commit: fix(cart): apply discounts before calculating total

Change: renamed Button prop "type" to "variant"
Commit: refactor(button): rename type prop to variant

Change: added an empty state to the search results page
Commit:
```

Expected answer: `feat(search): add empty state to results page`

## Try it yourself

Use the few-shot prompt with these changes and check that the format stays the same:

1. removed the unused `lodash` dependency
2. fixed the navbar overlapping the page on mobile
3. added unit tests for the price formatter
