---
title: Logic & Sets
id: logic-sets
---

# Logic and Set Theory

Welcome to the foundation of mathematics.

## Propositional Logic

A **proposition** is a statement that is either true or false.

$$
P \land Q \implies R
$$

## Lean Exercise

Here is a simple theorem in Lean:

```lean
theorem and_comm (p q : Prop) : p ∧ q ↔ q ∧ p := by
  apply Iff.intro
  . intro h
    apply And.intro
    . exact h.right
    . exact h.left
  . intro h
    apply And.intro
    . exact h.right
    . exact h.left
```

Try to prove $P \lor Q \iff Q \lor P$.
