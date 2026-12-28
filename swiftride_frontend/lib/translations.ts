export const translations = {
  en: {
    home: "Home",
    findTrips: "Find Trips",
    myBookings: "My Bookings",
    myProfile: "My Profile",
    bookTrip: "Book a Trip",
    exploreTrips: "Explore Trips",
    quickNavigation: "Quick Navigation",
    passengerServices: "Passenger Services",
    travelInformation: "Travel Information",
    about: "About SwiftRide",
    description:
      "Travel to your destination with ease. Find bus trips, choose your seat, and manage your bookings in one convenient platform.",
    chooseDestination: "Choose your destination",
    chooseSeat: "Select your seat",
    manageBooking: "Manage your booking",
    copyright: "All rights reserved.",
    tagline: "Your journey, our priority.",
  },

  km: {
    home: "ទំព័រដើម",
    findTrips: "ស្វែងរកការធ្វើដំណើរ",
    myBookings: "ការកក់របស់ខ្ញុំ",
    myProfile: "ប្រវត្តិរូបរបស់ខ្ញុំ",
    bookTrip: "កក់ការធ្វើដំណើរ",
    exploreTrips: "ស្វែងរកការធ្វើដំណើរ",
    quickNavigation: "តំណភ្ជាប់រហ័ស",
    passengerServices: "សេវាកម្មអ្នកដំណើរ",
    travelInformation: "ព័ត៌មានអំពីការធ្វើដំណើរ",
    about: "អំពី SwiftRide",
    description:
      "ធ្វើដំណើរទៅកាន់គោលដៅរបស់អ្នកយ៉ាងងាយស្រួល។ ស្វែងរកឡានក្រុង ជ្រើសរើសកៅអី និងគ្រប់គ្រងការកក់របស់អ្នកនៅកន្លែងតែមួយ។",
    chooseDestination: "ជ្រើសរើសគោលដៅរបស់អ្នក",
    chooseSeat: "ជ្រើសរើសកៅអីរបស់អ្នក",
    manageBooking: "គ្រប់គ្រងការកក់របស់អ្នក",
    copyright: "រក្សាសិទ្ធិគ្រប់យ៉ាង។",
    tagline: "ការធ្វើដំណើររបស់អ្នក គឺជាអាទិភាពរបស់យើង។",
  },
} as const;

export type Language = keyof typeof translations;
