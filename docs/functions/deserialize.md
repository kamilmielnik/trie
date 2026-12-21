[**@kamilmielnik/trie**](../README.md)

***

[@kamilmielnik/trie](../README.md) / deserialize

# Function: deserialize()

> **deserialize**(`serialized`): [`Node`](../interfaces/Node.md)

Defined in: [lib/deserialize.ts:19](https://github.com/kamilmielnik/trie/blob/master/src/lib/deserialize.ts#L19)

Creates a new [Node](../interfaces/Node.md) by deserializing given string.

The inverse of [serialize](serialize.md).

Limitations:
- It does not fully validate its input. Given a string that was not returned by [serialize](serialize.md),
  it may silently drop words or create [Nodes](../interfaces/Node.md) without words instead of throwing.

## Parameters

### serialized

`string`

String with value returned by [serialize](serialize.md).

## Returns

[`Node`](../interfaces/Node.md)

Instance of a root [Node](../interfaces/Node.md) of deserialized string.
