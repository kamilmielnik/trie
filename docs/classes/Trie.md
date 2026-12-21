[**@kamilmielnik/trie**](../README.md)

***

[@kamilmielnik/trie](../README.md) / Trie

# Class: Trie

Defined in: [Trie.ts:18](https://github.com/kamilmielnik/trie/blob/master/src/Trie.ts#L18)

A class representing the [Trie data structure](https://en.wikipedia.org/wiki/Trie).

## Constructors

### Constructor

> **new Trie**(`root?`): `Trie`

Defined in: [Trie.ts:56](https://github.com/kamilmielnik/trie/blob/master/src/Trie.ts#L56)

Creates a new Trie with optionally given root [Node](../interfaces/Node.md).

#### Parameters

##### root?

[`Node`](../interfaces/Node.md) = `{}`

Root [Node](../interfaces/Node.md) of the Trie to be created.

#### Returns

`Trie`

## Properties

### root

> `readonly` **root**: [`Node`](../interfaces/Node.md)

Defined in: [Trie.ts:49](https://github.com/kamilmielnik/trie/blob/master/src/Trie.ts#L49)

Represents the root [Node](../interfaces/Node.md) of the Trie.
It's not a copy. Mutate at your own risk.

## Methods

### add()

> **add**(`word`): [`Node`](../interfaces/Node.md)

Defined in: [Trie.ts:66](https://github.com/kamilmielnik/trie/blob/master/src/Trie.ts#L66)

Inserts given word into the Trie.

#### Parameters

##### word

`string`

Word to be inserted into the Trie.

#### Returns

[`Node`](../interfaces/Node.md)

[Node](../interfaces/Node.md) representing the end of the added word.

***

### find()

> **find**(`prefix`): [`Node`](../interfaces/Node.md) \| `undefined`

Defined in: [Trie.ts:76](https://github.com/kamilmielnik/trie/blob/master/src/Trie.ts#L76)

Finds [Node](../interfaces/Node.md) representing given prefix in the Trie.

#### Parameters

##### prefix

`string`

Prefix to be found.

#### Returns

[`Node`](../interfaces/Node.md) \| `undefined`

[Node](../interfaces/Node.md) representing a given prefix, undefined if there is no such node.

***

### has()

> **has**(`word`): `boolean`

Defined in: [Trie.ts:86](https://github.com/kamilmielnik/trie/blob/master/src/Trie.ts#L86)

Tells you whether given word is in the Trie.

#### Parameters

##### word

`string`

Word to be found.

#### Returns

`boolean`

true if given word is in the Trie, false otherwise.

***

### hasPrefix()

> **hasPrefix**(`prefix`): `boolean`

Defined in: [Trie.ts:98](https://github.com/kamilmielnik/trie/blob/master/src/Trie.ts#L98)

Tells you whether there are any words with given prefix in the Trie.

See: https://en.wikipedia.org/wiki/String_operations#Prefixes

#### Parameters

##### prefix

`string`

Prefix to be found.

#### Returns

`boolean`

true if there are any words with given prefix in the Trie, false otherwise.

***

### remove()

> **remove**(`word`): `boolean`

Defined in: [Trie.ts:108](https://github.com/kamilmielnik/trie/blob/master/src/Trie.ts#L108)

Removes given word from the Trie if it exists.

#### Parameters

##### word

`string`

Word to be removed.

#### Returns

`boolean`

true if the word was removed, false otherwise.

***

### serialize()

> **serialize**(): `string`

Defined in: [Trie.ts:131](https://github.com/kamilmielnik/trie/blob/master/src/Trie.ts#L131)

Converts the Trie into a string.

The inverse of [deserialize](#deserialize).

It serializes [42.8 MB Polish dictionary](https://sjp.pl/slownik/growy/) down to 18.7 MB (-56%).

It serializes [1.9 MB English (US) dictionary](https://www.wordgamedictionary.com/twl06/download/twl06.txt) down to 1.4 MB (-30%).

It serializes [3 MB English (GB) dictionary](https://www.wordgamedictionary.com/sowpods/download/sowpods.txt) down to 2 MB (-32%).

Limitations:
- Words containing [OPEN\_PARENS](../variables/OPEN_PARENS.md) or [CLOSE\_PARENS](../variables/CLOSE_PARENS.md) are not escaped, so the output cannot be deserialized correctly.
- The empty word is not preserved.
- It is recursive, so it throws a `RangeError` for words long enough to exceed the call stack
  (tens of thousands of characters, depending on the runtime).

#### Returns

`string`

String with serialized data.

***

### toArray()

> **toArray**(`options?`): [`Descendant`](../type-aliases/Descendant.md)[]

Defined in: [Trie.ts:141](https://github.com/kamilmielnik/trie/blob/master/src/Trie.ts#L141)

Finds all [descendants](../type-aliases/Descendant.md) of the Trie's root and returns them as an array.

#### Parameters

##### options?

[`TraverseOptions`](../type-aliases/TraverseOptions.md)

See [TraverseOptions](../type-aliases/TraverseOptions.md).

#### Returns

[`Descendant`](../type-aliases/Descendant.md)[]

An array of [descendants](../type-aliases/Descendant.md).

***

### traverse()

> **traverse**(`callback`, `options?`): `void`

Defined in: [Trie.ts:151](https://github.com/kamilmielnik/trie/blob/master/src/Trie.ts#L151)

Visits every descendant [Node](../interfaces/Node.md) of the Trie and calls a callback.

#### Parameters

##### callback

[`TraverseCallback`](../type-aliases/TraverseCallback.md)

Callback that will be called for each visited [Node](../interfaces/Node.md). Return true from callback to stop traversing.

##### options?

[`TraverseOptions`](../type-aliases/TraverseOptions.md)

See [TraverseOptions](../type-aliases/TraverseOptions.md).

#### Returns

`void`

***

### deserialize()

> `static` **deserialize**(`serialized`): `Trie`

Defined in: [Trie.ts:31](https://github.com/kamilmielnik/trie/blob/master/src/Trie.ts#L31)

Creates a new Trie by deserializing given string.

The inverse of [serialize](#serialize).

Limitations:
- It does not fully validate its input. Given a string that was not returned by [serialize](#serialize),
  it may silently drop words or create [Nodes](../interfaces/Node.md) without words instead of throwing.

#### Parameters

##### serialized

`string`

String with serialized data.

#### Returns

`Trie`

Trie representing deserialized data.

***

### fromArray()

> `static` **fromArray**(`words`): `Trie`

Defined in: [Trie.ts:41](https://github.com/kamilmielnik/trie/blob/master/src/Trie.ts#L41)

Creates a new Trie based on array of words.

#### Parameters

##### words

`string`[]

array of words to put in the Trie.

#### Returns

`Trie`

New Trie containing all given words.
