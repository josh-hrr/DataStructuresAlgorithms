import { describe, expect, test } from "vitest";
import in_order_search from "../../problems/trees/BTInOrder";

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

function insert(root: BinaryNode<number> | null, value: number): BinaryNode<number> {
  if (!root) {
    return { value };
  }
  if (value <= root.value) {
    root.left = insert(root.left ?? null, value);
  } else {
    root.right = insert(root.right ?? null, value);
  }
  return root;
}

describe("Binary tree in-order traversal", () => {
  test("visits left subtree, then root, then right subtree", () => {
    expect(in_order_search(tree)).toEqual([
      5, 7, 10, 15, 20, 29, 30, 45, 50, 100,
    ]);
  });

  test("returns a binary search tree's values in sorted order", () => {
    const values = [50, 30, 70, 20, 40, 60, 80, 35, 45, 65, 10, 75];
    let root: BinaryNode<number> | null = null;
    for (const v of values) {
      root = insert(root, v);
    }
    expect(in_order_search(root!)).toEqual([...values].sort((a, b) => a - b));
  });

  test("single node", () => {
    expect(in_order_search({ value: 42 })).toEqual([42]);
  });

  test("children given as undefined instead of null", () => {
    const root: BinaryNode<number> = {
      value: 1,
      left: { value: 2 },
      right: { value: 3 },
    };
    expect(in_order_search(root)).toEqual([2, 1, 3]);
  });

  test("left-skewed tree comes out bottom to top", () => {
    const root: BinaryNode<number> = {
      value: 1,
      left: { value: 2, left: { value: 3, left: { value: 4 } } },
    };
    expect(in_order_search(root)).toEqual([4, 3, 2, 1]);
  });

  test("right-skewed tree comes out top to bottom", () => {
    const root: BinaryNode<number> = {
      value: 1,
      right: { value: 2, right: { value: 3, right: { value: 4 } } },
    };
    expect(in_order_search(root)).toEqual([1, 2, 3, 4]);
  });

  test("zig-zag tree", () => {
    const root: BinaryNode<number> = {
      value: 1,
      left: { value: 2, right: { value: 3, left: { value: 4 } } },
    };
    expect(in_order_search(root)).toEqual([2, 4, 3, 1]);
  });

  test("keeps duplicate and negative values", () => {
    const root: BinaryNode<number> = {
      value: 0,
      left: { value: -1, right: { value: -1 } },
      right: { value: 3, left: { value: 3 } },
    };
    expect(in_order_search(root)).toEqual([-1, -1, 0, 3, 3]);
  });

  test("does not mutate the tree", () => {
    const snapshot = structuredClone(tree);
    in_order_search(tree);
    expect(tree).toEqual(snapshot);
  });

  test("returns a fresh array on each call", () => {
    const first = in_order_search(tree);
    const second = in_order_search(tree);
    expect(second).toEqual(first);
    expect(second).not.toBe(first);
  });

  test("handles a deep tree", () => {
    let root: BinaryNode<number> = { value: 999 };
    for (let i = 998; i >= 0; i--) {
      root = { value: i, left: root };
    }
    const expected = Array.from({ length: 1000 }, (_, i) => 999 - i);
    expect(in_order_search(root)).toEqual(expected);
  });
});
