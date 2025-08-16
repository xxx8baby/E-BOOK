import { useState } from "react"
import { View, Text, ScrollView, TouchableOpacity, Dimensions } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { useLocalSearchParams, router } from "expo-router"

const { width } = Dimensions.get("window")

// Mock book data
const bookDetails = {
  1: {
    id: 1,
    title: "Advanced Mathematics",
    author: "Dr. Sarah Johnson",
    category: "Mathematics",
    price: 29.99,
    rating: 4.8,
    reviews: 124,
    pages: 456,
    language: "English",
    publisher: "Academic Press",
    year: 2023,
    image: "[IMAGE: Math textbook cover]",
    description:
      "This comprehensive guide covers advanced mathematical concepts including calculus, linear algebra, and differential equations. Perfect for undergraduate and graduate students.",
    tableOfContents: [
      "Chapter 1: Calculus Fundamentals",
      "Chapter 2: Linear Algebra",
      "Chapter 3: Differential Equations",
      "Chapter 4: Complex Analysis",
      "Chapter 5: Probability Theory",
    ],
  },
  // Add more book details as needed
}

export default function BookDetailScreen() {
  const { id } = useLocalSearchParams()
  const [isInCart, setIsInCart] = useState(false)
  const [activeTab, setActiveTab] = useState("overview")

  const book = bookDetails[id as keyof typeof bookDetails] || bookDetails[1]

  const addToCart = () => {
    setIsInCart(true)
    // Add cart logic here
  }

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="flex-row items-center justify-between px-6 py-4">
          <TouchableOpacity className="bg-card rounded-2xl p-3 border border-border" onPress={() => router.back()}>
            <Text className="text-card-foreground">[ICON: Back Arrow]</Text>
          </TouchableOpacity>
          <TouchableOpacity className="bg-card rounded-2xl p-3 border border-border">
            <Text className="text-card-foreground">[ICON: Share]</Text>
          </TouchableOpacity>
        </View>

        {/* Book Cover and Basic Info */}
        <View className="px-6 mb-6">
          <View className="bg-muted rounded-3xl h-64 mb-4 items-center justify-center">
            <Text className="text-muted-foreground text-center px-4">{book.image}</Text>
          </View>

          <Text className="text-2xl font-bold text-foreground mb-2">{book.title}</Text>
          <Text className="text-lg text-muted-foreground mb-4">by {book.author}</Text>

          <View className="flex-row items-center mb-4">
            <View className="flex-row items-center mr-4">
              <Text className="text-yellow-500 mr-1">[ICON: Star]</Text>
              <Text className="font-semibold text-foreground">{book.rating}</Text>
              <Text className="text-muted-foreground ml-1">({book.reviews} reviews)</Text>
            </View>
            <View className="bg-accent rounded-full px-3 py-1">
              <Text className="text-accent-foreground font-medium text-sm">{book.category}</Text>
            </View>
          </View>

          <Text className="text-3xl font-bold text-primary mb-6">${book.price}</Text>
        </View>

        {/* Tabs */}
        <View className="px-6 mb-6">
          <View className="flex-row bg-card rounded-2xl p-1 border border-border">
            <TouchableOpacity
              className={`flex-1 py-3 rounded-xl items-center ${activeTab === "overview" ? "bg-primary" : ""}`}
              onPress={() => setActiveTab("overview")}
            >
              <Text
                className={`font-semibold ${activeTab === "overview" ? "text-primary-foreground" : "text-card-foreground"}`}
              >
                Overview
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              className={`flex-1 py-3 rounded-xl items-center ${activeTab === "contents" ? "bg-primary" : ""}`}
              onPress={() => setActiveTab("contents")}
            >
              <Text
                className={`font-semibold ${activeTab === "contents" ? "text-primary-foreground" : "text-card-foreground"}`}
              >
                Contents
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              className={`flex-1 py-3 rounded-xl items-center ${activeTab === "details" ? "bg-primary" : ""}`}
              onPress={() => setActiveTab("details")}
            >
              <Text
                className={`font-semibold ${activeTab === "details" ? "text-primary-foreground" : "text-card-foreground"}`}
              >
                Details
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Tab Content */}
        <View className="px-6 mb-8">
          {activeTab === "overview" && (
            <View>
              <Text className="text-lg font-bold text-foreground mb-3">Description</Text>
              <Text className="text-foreground leading-6 mb-6">{book.description}</Text>

              <Text className="text-lg font-bold text-foreground mb-3">What You'll Learn</Text>
              <View className="space-y-2">
                <View className="flex-row items-start">
                  <Text className="text-primary mr-2">[ICON: Check]</Text>
                  <Text className="text-foreground flex-1">Advanced calculus techniques and applications</Text>
                </View>
                <View className="flex-row items-start">
                  <Text className="text-primary mr-2">[ICON: Check]</Text>
                  <Text className="text-foreground flex-1">Linear algebra fundamentals and matrix operations</Text>
                </View>
                <View className="flex-row items-start">
                  <Text className="text-primary mr-2">[ICON: Check]</Text>
                  <Text className="text-foreground flex-1">Differential equations solving methods</Text>
                </View>
              </View>
            </View>
          )}

          {activeTab === "contents" && (
            <View>
              <Text className="text-lg font-bold text-foreground mb-4">Table of Contents</Text>
              {book.tableOfContents.map((chapter, index) => (
                <View key={index} className="bg-card rounded-2xl p-4 mb-3 border border-border">
                  <Text className="font-semibold text-card-foreground">{chapter}</Text>
                </View>
              ))}
            </View>
          )}

          {activeTab === "details" && (
            <View>
              <Text className="text-lg font-bold text-foreground mb-4">Book Details</Text>
              <View className="space-y-3">
                <View className="flex-row justify-between py-2">
                  <Text className="text-muted-foreground">Pages</Text>
                  <Text className="font-semibold text-foreground">{book.pages}</Text>
                </View>
                <View className="flex-row justify-between py-2">
                  <Text className="text-muted-foreground">Language</Text>
                  <Text className="font-semibold text-foreground">{book.language}</Text>
                </View>
                <View className="flex-row justify-between py-2">
                  <Text className="text-muted-foreground">Publisher</Text>
                  <Text className="font-semibold text-foreground">{book.publisher}</Text>
                </View>
                <View className="flex-row justify-between py-2">
                  <Text className="text-muted-foreground">Year</Text>
                  <Text className="font-semibold text-foreground">{book.year}</Text>
                </View>
              </View>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Bottom Action Bar */}
      <View className="px-6 py-4 bg-background border-t border-border">
        <View className="flex-row space-x-3">
          <TouchableOpacity className="bg-card rounded-2xl p-4 border border-border">
            <Text className="text-card-foreground">[ICON: Bookmark]</Text>
          </TouchableOpacity>
          <TouchableOpacity
            className={`flex-1 rounded-2xl py-4 items-center ${isInCart ? "bg-secondary" : "bg-primary"}`}
            onPress={addToCart}
            disabled={isInCart}
          >
            <Text className={`font-bold text-lg ${isInCart ? "text-secondary-foreground" : "text-primary-foreground"}`}>
              {isInCart ? "Added to Cart" : "Add to Cart"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  )
}
