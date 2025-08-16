"use client"

import { useState } from "react"
import { View, Text, ScrollView, TouchableOpacity, FlatList } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { router } from "expo-router"

// Mock cart data
const cartItems = [
  {
    id: 1,
    title: "Advanced Mathematics",
    author: "Dr. Sarah Johnson",
    price: 29.99,
    quantity: 1,
    image: "[IMAGE: Math textbook cover]",
  },
  {
    id: 2,
    title: "Biology Fundamentals",
    author: "Prof. Michael Chen",
    price: 34.99,
    quantity: 2,
    image: "[IMAGE: Biology textbook cover]",
  },
]

export default function CartScreen() {
  const [items, setItems] = useState(cartItems)

  const updateQuantity = (id: number, change: number) => {
    setItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: Math.max(0, item.quantity + change) } : item))
        .filter((item) => item.quantity > 0),
    )
  }

  const removeItem = (id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = subtotal * 0.08
  const total = subtotal + tax

  const renderCartItem = ({ item }: { item: (typeof cartItems)[0] }) => (
    <View className="bg-card rounded-2xl p-4 mb-4 border border-border">
      <View className="flex-row">
        <View className="bg-muted rounded-xl w-16 h-20 mr-4 items-center justify-center">
          <Text className="text-muted-foreground text-xs text-center">{item.image}</Text>
        </View>

        <View className="flex-1">
          <Text className="font-bold text-card-foreground mb-1" numberOfLines={2}>
            {item.title}
          </Text>
          <Text className="text-muted-foreground text-sm mb-2">{item.author}</Text>
          <Text className="font-bold text-primary text-lg">${item.price}</Text>
        </View>

        <View className="items-end justify-between">
          <TouchableOpacity className="p-2" onPress={() => removeItem(item.id)}>
            <Text className="text-destructive">[ICON: Trash]</Text>
          </TouchableOpacity>

          <View className="flex-row items-center bg-muted rounded-xl">
            <TouchableOpacity className="p-2" onPress={() => updateQuantity(item.id, -1)}>
              <Text className="text-muted-foreground font-bold">-</Text>
            </TouchableOpacity>
            <Text className="px-3 font-semibold text-foreground">{item.quantity}</Text>
            <TouchableOpacity className="p-2" onPress={() => updateQuantity(item.id, 1)}>
              <Text className="text-primary font-bold">+</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  )

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="flex-1">
        {/* Header */}
        <View className="flex-row items-center justify-between px-6 py-4">
          <TouchableOpacity className="bg-card rounded-2xl p-3 border border-border" onPress={() => router.back()}>
            <Text className="text-card-foreground">[ICON: Back Arrow]</Text>
          </TouchableOpacity>
          <Text className="text-xl font-bold text-foreground">Shopping Cart</Text>
          <View className="w-12" />
        </View>

        {items.length === 0 ? (
          <View className="flex-1 items-center justify-center px-6">
            <Text className="text-6xl mb-4">[ICON: Empty Cart]</Text>
            <Text className="text-xl font-bold text-foreground mb-2">Your cart is empty</Text>
            <Text className="text-muted-foreground text-center mb-6">
              Browse our collection and add some books to get started
            </Text>
            <TouchableOpacity className="bg-primary rounded-2xl py-4 px-8" onPress={() => router.back()}>
              <Text className="text-primary-foreground font-bold">Start Shopping</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <ScrollView className="flex-1 px-6">
              <FlatList
                data={items}
                renderItem={renderCartItem}
                keyExtractor={(item) => item.id.toString()}
                scrollEnabled={false}
              />
            </ScrollView>

            {/* Order Summary */}
            <View className="px-6 py-4 bg-card border-t border-border">
              <Text className="text-lg font-bold text-card-foreground mb-4">Order Summary</Text>

              <View className="space-y-2 mb-4">
                <View className="flex-row justify-between">
                  <Text className="text-muted-foreground">Subtotal</Text>
                  <Text className="font-semibold text-card-foreground">${subtotal.toFixed(2)}</Text>
                </View>
                <View className="flex-row justify-between">
                  <Text className="text-muted-foreground">Tax</Text>
                  <Text className="font-semibold text-card-foreground">${tax.toFixed(2)}</Text>
                </View>
                <View className="h-px bg-border my-2" />
                <View className="flex-row justify-between">
                  <Text className="text-lg font-bold text-card-foreground">Total</Text>
                  <Text className="text-lg font-bold text-primary">${total.toFixed(2)}</Text>
                </View>
              </View>

              <TouchableOpacity className="bg-primary rounded-2xl py-4 items-center">
                <Text className="text-primary-foreground font-bold text-lg">Proceed to Checkout</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </View>
    </SafeAreaView>
  )
}
