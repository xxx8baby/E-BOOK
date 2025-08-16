"use client"

import { useState } from "react"
import { View, Text, TextInput, TouchableOpacity, ScrollView, SafeAreaView, FlatList, Dimensions } from "react-native"
import { router } from "expo-router"
import { Ionicons } from "@expo/vector-icons"

const { width } = Dimensions.get("window")

const books = [
  {
    id: 1,
    title: "Advanced Mathematics",
    author: "Dr. Sarah Johnson",
    category: "Mathematics",
    price: 29.99,
    rating: 4.8,
    reviews: 124,
    image: "[IMAGE: Math textbook cover]",
    featured: true,
  },
  {
    id: 2,
    title: "Biology Fundamentals",
    author: "Prof. Michael Chen",
    category: "Science",
    price: 34.99,
    rating: 4.6,
    reviews: 89,
    image: "[IMAGE: Biology textbook cover]",
    featured: true,
  },
  {
    id: 3,
    title: "English Literature Classics",
    author: "Dr. Emily Watson",
    category: "English",
    price: 24.99,
    rating: 4.9,
    reviews: 156,
    image: "[IMAGE: Literature book cover]",
    featured: false,
  },
  {
    id: 4,
    title: "World History",
    author: "Prof. David Miller",
    category: "Social Studies",
    price: 32.99,
    rating: 4.7,
    reviews: 98,
    image: "[IMAGE: History textbook cover]",
    featured: false,
  },
  {
    id: 5,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    category: "Novels",
    price: 12.99,
    rating: 4.5,
    reviews: 234,
    image: "[IMAGE: Great Gatsby cover]",
    featured: false,
  },
  {
    id: 6,
    title: "Children's Adventure Stories",
    author: "Various Authors",
    category: "Story Books",
    price: 18.99,
    rating: 4.8,
    reviews: 67,
    image: "[IMAGE: Children's story book cover]",
    featured: false,
  },
]

const categories = ["All", "Textbooks", "Novels", "Story Books", "Mathematics", "Science", "English", "Social Studies"]

const subjects = [
  { name: "Mathematics", icon: "calculator", color: "#3B82F6" },
  { name: "Science", icon: "flask", color: "#10B981" },
  { name: "English", icon: "book", color: "#F59E0B" },
  { name: "Social Studies", icon: "globe", color: "#EF4444" },
]

export default function EduShelfApp() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [cartItems, setCartItems] = useState<number[]>([])

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.category.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "All" || book.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const featuredBooks = books.filter((book) => book.featured)

  const addToCart = (id: number) => {
    setCartItems((prev) => (prev.includes(id) ? prev : [...prev, id]))
  }

  const renderFeaturedBook = ({ item }: { item: (typeof books)[0] }) => (
    <TouchableOpacity
      onPress={() => router.push(`/book/${item.id}`)}
      className="bg-card rounded-3xl p-4 mr-4 border border-border"
      style={{ width: width * 0.7 }}
    >
      <View className="bg-muted rounded-2xl h-32 mb-3 items-center justify-center">
        <Text className="text-muted-foreground text-center px-2">{item.image}</Text>
      </View>
      <Text className="font-bold text-card-foreground text-lg mb-1" numberOfLines={2}>
        {item.title}
      </Text>
      <Text className="text-muted-foreground text-sm mb-2">{item.author}</Text>
      <View className="flex-row items-center justify-between">
        <Text className="font-bold text-primary text-xl">${item.price}</Text>
        <View className="flex-row items-center">
          <Ionicons name="star" size={16} color="#F59E0B" />
          <Text className="text-card-foreground ml-1 font-medium">{item.rating}</Text>
        </View>
      </View>
    </TouchableOpacity>
  )

  const renderSubject = ({ item }: { item: (typeof subjects)[0] }) => (
    <TouchableOpacity
      onPress={() => setSelectedCategory(item.name)}
      className="bg-card rounded-2xl p-4 items-center mr-4 border border-border"
      style={{ width: 100 }}
    >
      <View className="w-12 h-12 rounded-xl items-center justify-center mb-2" style={{ backgroundColor: item.color }}>
        <Ionicons name={item.icon as any} size={24} color="white" />
      </View>
      <Text className="text-card-foreground font-medium text-center text-sm">{item.name}</Text>
    </TouchableOpacity>
  )

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-6 py-4">
          <View className="flex-row items-center justify-between mb-4">
            <View className="flex-1">
              <Text className="text-3xl font-bold text-foreground">EduShelf</Text>
              <Text className="text-muted-foreground">Learn smarter, not harder</Text>
            </View>
            <TouchableOpacity onPress={() => router.push("/cart")} className="bg-primary rounded-2xl p-3 relative">
              <Ionicons name="bag" size={24} color="white" />
              {cartItems.length > 0 && (
                <View className="absolute -top-2 -right-2 bg-secondary rounded-full w-6 h-6 items-center justify-center">
                  <Text className="text-secondary-foreground font-bold text-xs">{cartItems.length}</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>

          {/* Search */}
          <View className="relative mb-6">
            <TextInput
              className="bg-card rounded-2xl px-12 py-4 text-base text-card-foreground border border-border"
              placeholder="Search books, authors, subjects..."
              placeholderTextColor="#9CA3AF"
              value={searchTerm}
              onChangeText={setSearchTerm}
            />
            <Ionicons name="search" size={20} color="#9CA3AF" style={{ position: "absolute", left: 16, top: 18 }} />
          </View>
        </View>

        {/* Subjects */}
        <View className="mb-6">
          <Text className="text-xl font-bold text-foreground px-6 mb-4">Browse by Subject</Text>
          <FlatList
            data={subjects}
            renderItem={renderSubject}
            keyExtractor={(item) => item.name}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 24 }}
          />
        </View>

        {/* Featured Books */}
        <View className="mb-6">
          <Text className="text-xl font-bold text-foreground px-6 mb-4">Featured Books</Text>
          <FlatList
            data={featuredBooks}
            renderItem={renderFeaturedBook}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 24 }}
          />
        </View>

        {/* Category Filter */}
        <View className="px-6 mb-6">
          <Text className="text-xl font-bold text-foreground mb-4">Categories</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="flex-row gap-3">
              {categories.map((category) => (
                <TouchableOpacity
                  key={category}
                  onPress={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-2xl border ${
                    selectedCategory === category ? "bg-primary border-primary" : "bg-card border-border"
                  }`}
                >
                  <Text
                    className={`font-medium ${
                      selectedCategory === category ? "text-primary-foreground" : "text-card-foreground"
                    }`}
                  >
                    {category}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Books Grid */}
        <View className="px-6 mb-6">
          <Text className="text-xl font-bold text-foreground mb-4">
            {searchTerm ? `Search Results (${filteredBooks.length})` : "All Books"}
          </Text>

          {filteredBooks.length === 0 ? (
            <View className="bg-card rounded-2xl p-8 items-center border border-border">
              <Text className="text-muted-foreground text-center">
                No books found. Try a different search term or category.
              </Text>
            </View>
          ) : (
            <View className="gap-4">
              {filteredBooks.map((book) => (
                <TouchableOpacity
                  key={book.id}
                  onPress={() => router.push(`/book/${book.id}`)}
                  className="bg-card rounded-2xl p-4 border border-border"
                >
                  <View className="flex-row">
                    <View className="bg-muted rounded-xl w-16 h-20 mr-4 items-center justify-center">
                      <Text className="text-muted-foreground text-xs text-center">{book.image}</Text>
                    </View>

                    <View className="flex-1">
                      <Text className="font-bold text-card-foreground text-lg mb-1" numberOfLines={2}>
                        {book.title}
                      </Text>
                      <Text className="text-muted-foreground text-sm mb-2">{book.author}</Text>
                      <View className="bg-accent rounded-full px-2 py-1 self-start mb-2">
                        <Text className="text-accent-foreground text-xs font-medium">{book.category}</Text>
                      </View>
                      <View className="flex-row items-center justify-between">
                        <Text className="font-bold text-primary text-xl">${book.price}</Text>
                        <View className="flex-row items-center">
                          <Ionicons name="star" size={16} color="#F59E0B" />
                          <Text className="text-card-foreground ml-1 font-medium">{book.rating}</Text>
                          <Text className="text-muted-foreground ml-1">({book.reviews})</Text>
                        </View>
                      </View>
                    </View>

                    <TouchableOpacity
                      onPress={() => addToCart(book.id)}
                      className={`ml-3 rounded-2xl p-3 ${cartItems.includes(book.id) ? "bg-secondary" : "bg-primary"}`}
                    >
                      <Ionicons name={cartItems.includes(book.id) ? "checkmark" : "add"} size={20} color="white" />
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}
