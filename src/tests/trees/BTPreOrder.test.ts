import { describe, expect, test } from "vitest";
import pre_order_search from "../../problems/trees/BTPreOrder";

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

describe("Binary tree pre-order traversal", () => {
  test("visits root, then left subtree, then right subtree", () => {
    expect(pre_order_search(tree)).toEqual([
      20, 10, 5, 7, 15, 50, 30, 29, 45, 100,
    ]);
  });

  test("single node", () => {
    expect(pre_order_search({ value: 42 })).toEqual([42]);
  });

  test("children given as undefined instead of null", () => {
    const root: BinaryNode<number> = {
      value: 1,
      left: { value: 2 },
      right: { value: 3 },
    };
    expect(pre_order_search(root)).toEqual([1, 2, 3]);
  });

  test("left-skewed tree", () => {
    const root: BinaryNode<number> = {
      value: 1,
      left: { value: 2, left: { value: 3, left: { value: 4 } } },
    };
    expect(pre_order_search(root)).toEqual([1, 2, 3, 4]);
  });

  test("right-skewed tree", () => {
    const root: BinaryNode<number> = {
      value: 1,
      right: { value: 2, right: { value: 3, right: { value: 4 } } },
    };
    expect(pre_order_search(root)).toEqual([1, 2, 3, 4]);
  });

  test("zig-zag tree", () => {
    const root: BinaryNode<number> = {
      value: 1,
      left: { value: 2, right: { value: 3, left: { value: 4 } } },
    };
    expect(pre_order_search(root)).toEqual([1, 2, 3, 4]);
  });

  test("keeps duplicate and negative values", () => {
    const root: BinaryNode<number> = {
      value: 0,
      left: { value: -1, left: { value: -1 } },
      right: { value: 0 },
    };
    expect(pre_order_search(root)).toEqual([0, -1, -1, 0]);
  });

  test("does not mutate the tree", () => {
    const snapshot = structuredClone(tree);
    pre_order_search(tree);
    expect(tree).toEqual(snapshot);
  });

  test("returns a fresh array on each call", () => {
    const first = pre_order_search(tree);
    const second = pre_order_search(tree);
    expect(second).toEqual(first);
    expect(second).not.toBe(first);
  });

  test("handles a deep tree", () => {
    let root: BinaryNode<number> = { value: 999 };
    for (let i = 998; i >= 0; i--) {
      root = { value: i, left: root };
    }
    const expected = Array.from({ length: 1000 }, (_, i) => i);
    expect(pre_order_search(root)).toEqual(expected);
  });
});
