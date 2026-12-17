import { describe, expect, test } from "vitest";
import post_order_search from "../../problems/trees/BTPostOrder";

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

describe("Binary tree post-order traversal", () => {
  test("visits left subtree, then right subtree, then root", () => {
    expect(post_order_search(tree)).toEqual([
      7, 5, 15, 10, 29, 45, 30, 100, 50, 20,
    ]);
  });

  test("root is always last and every child comes before its parent", () => {
    const result = post_order_search(tree);
    expect(result.at(-1)).toBe(20);

    const check = (node: BinaryNode<number> | null | undefined) => {
      if (!node) return;
      for (const child of [node.left, node.right]) {
        if (child) {
          expect(result.indexOf(child.value)).toBeLessThan(
            result.indexOf(node.value),
          );
        }
      }
      check(node.left);
      check(node.right);
    };
    check(tree);
  });

  test("single node", () => {
    expect(post_order_search({ value: 42 })).toEqual([42]);
  });

  test("children given as undefined instead of null", () => {
    const root: BinaryNode<number> = {
      value: 1,
      left: { value: 2 },
      right: { value: 3 },
    };
    expect(post_order_search(root)).toEqual([2, 3, 1]);
  });

  test("left-skewed tree comes out bottom to top", () => {
    const root: BinaryNode<number> = {
      value: 1,
      left: { value: 2, left: { value: 3, left: { value: 4 } } },
    };
    expect(post_order_search(root)).toEqual([4, 3, 2, 1]);
  });

  test("right-skewed tree comes out bottom to top", () => {
    const root: BinaryNode<number> = {
      value: 1,
      right: { value: 2, right: { value: 3, right: { value: 4 } } },
    };
    expect(post_order_search(root)).toEqual([4, 3, 2, 1]);
  });

  test("zig-zag tree", () => {
    const root: BinaryNode<number> = {
      value: 1,
      left: { value: 2, right: { value: 3, left: { value: 4 } } },
    };
    expect(post_order_search(root)).toEqual([4, 3, 2, 1]);
  });

  test("keeps duplicate and negative values", () => {
    const root: BinaryNode<number> = {
      value: 0,
      left: { value: -1, right: { value: -1 } },
      right: { value: 3, left: { value: 3 } },
    };
    expect(post_order_search(root)).toEqual([-1, -1, 3, 3, 0]);
  });

  test("does not mutate the tree", () => {
    const snapshot = structuredClone(tree);
    post_order_search(tree);
    expect(tree).toEqual(snapshot);
  });

  test("returns a fresh array on each call", () => {
    const first = post_order_search(tree);
    const second = post_order_search(tree);
    expect(second).toEqual(first);
    expect(second).not.toBe(first);
  });

  test("handles a deep tree", () => {
    let root: BinaryNode<number> = { value: 999 };
    for (let i = 998; i >= 0; i--) {
      root = { value: i, left: root };
    }
    const expected = Array.from({ length: 1000 }, (_, i) => 999 - i);
    expect(post_order_search(root)).toEqual(expected);
  });
});
