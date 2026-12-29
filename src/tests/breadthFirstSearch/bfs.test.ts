import { describe, expect, test } from "vitest";
import bfs from "../../problems/breadthFirstSearch/bfs";

type BinaryNode<T> = {
  value: T;
  left?: BinaryNode<T> | null;
  right?: BinaryNode<T> | null;
};

//          20
//        /    \
//      10      50
//     /  \    /  \
//    5   15  30  100
//     \     /  \
//      7   29  45
const tree: BinaryNode<number> = {
  value: 20,
  left: {
    value: 10,
    left: {
      value: 5,
      left: null,
      right: { value: 7, left: null, right: null },
    },
    right: { value: 15, left: null, right: null },
  },
  right: {
    value: 50,
    left: {
      value: 30,
      left: { value: 29, left: null, right: null },
      right: { value: 45, left: null, right: null },
    },
    right: { value: 100, left: null, right: null },
  },
};

describe("Breadth-first search", () => {
  test("finds the root, an inner node and a leaf", () => {
    expect(bfs(tree, 20)).toBe(true);
    expect(bfs(tree, 50)).toBe(true);
    expect(bfs(tree, 7)).toBe(true);
  });

  test("returns false when the value is not in the tree", () => {
    expect(bfs(tree, 999)).toBe(false);
  });

  test("single node", () => {
    expect(bfs({ value: 42 }, 42)).toBe(true);
    expect(bfs({ value: 42 }, 1)).toBe(false);
  });

  test("visits nodes level by level", () => {
    // each node logs its value when bfs reads it, so we can see the visit order
    const visited: number[] = [];
    const node = (
      value: number,
      left?: BinaryNode<number>,
      right?: BinaryNode<number>,
    ): BinaryNode<number> => ({
      get value() {
        visited.push(value);
        return value;
      },
      left,
      right,
    });

    //      1
    //     / \
    //    2   3
    //   / \   \
    //  4   5   6
    const root = node(1, node(2, node(4), node(5)), node(3, undefined, node(6)));

    bfs(root, 999);
    expect(visited).toEqual([1, 2, 3, 4, 5, 6]);
  });
});
