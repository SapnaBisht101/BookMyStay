
const sampleListing = [
    {
        title: "Cozy BeachFront Cottage",
        description: "escape to this charming beachfront cottage for a relaxing getaway",
        image: {
            url: "https://plus.unsplash.com/premium_photo-1687960116497-0dc41e1808a2?q=80&w=2671&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            filename: "listingimage"
        },
        price: 1500,
        location: "Malibu",
        country: "United States",
    },
    {
        title: "Mountain View Cabin",
        description: "a peaceful cabin surrounded by beautiful mountains and fresh air",
        image: {
            url: "https://plus.unsplash.com/premium_photo-1684338795288-097525d127f0?q=80&w=2671&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            filename: "listingimage"
        },
        price: 2200,
        location: "Aspen",
        country: "United States",
    },
    {
        title: "Modern City Apartment",
        description: "stylish apartment located in the heart of the city",
        image: {
            url: "https://images.unsplash.com/photo-1782226796423-8d72656a332c?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            filename: "listingimage"
        },
        price: 1800,
        location: "New York City",
        country: "United States",
    },
    {
        title: "Lakefront Villa",
        description: "luxurious villa with stunning views of a peaceful lake",
        image: {
            url: "https://images.unsplash.com/photo-1684182309189-a1384f3d7d4c?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            filename: "listingimage"
        },
        price: 3500,
        location: "Lake Tahoe",
        country: "United States",
    },
    {
        title: "Luxury Beach House",
        description: "beautiful luxury house just a few steps away from the beach",
        image: {
            url: "https://images.unsplash.com/photo-1559767949-0faa5c7e9992?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            filename: "listingimage"
        },
        price: 4200,
        location: "Miami",
        country: "United States",
    },
    {
        title: "Cozy Forest Retreat",
        description: "a quiet retreat surrounded by trees and nature",
        image: {
            url: "https://images.unsplash.com/photo-1591825729269-caeb344f6df2?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            filename: "listingimage"
        },
        price: 1700,
        location: "Portland",
        country: "United States",
    },
    {
        title: "Downtown Loft",
        description: "spacious loft with modern interiors and city views",
        image: {
            url: "https://images.unsplash.com/photo-1601918774946-25832a4be0d6?q=80&w=2669&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            filename: "listingimage"
        },
        price: 2500,
        location: "Chicago",
        country: "United States",
    },
    {
        title: "Countryside Farmhouse",
        description: "beautiful farmhouse offering a relaxing countryside experience",
        image: {
            url: "https://plus.unsplash.com/premium_photo-1684508638760-72ad80c0055f?q=80&w=2671&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            filename: "listingimage"
        },
        price: 1900,
        location: "Nashville",
        country: "United States",
    },
    {
        title: "Ocean View Apartment",
        description: "comfortable apartment with breathtaking ocean views",
        image: {
            url: "https://images.unsplash.com/photo-1761782791727-3994283faa88?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            filename: "listingimage"
        },
        price: 2800,
        location: "San Diego",
        country: "United States",
    },
    {
        title: "Desert Oasis",
        description: "unique desert home with a relaxing pool and beautiful surroundings",
        image: {
            url: "https://images.unsplash.com/photo-1782226796423-8d72656a332c?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            filename: "listingimage"
        },
        price: 2300,
        location: "Phoenix",
        country: "United States",
    },
    {
        title: "Historic Townhouse",
        description: "charming historic townhouse with classic architecture",
        image: {
            url: "https://images.unsplash.com/photo-1591825729269-caeb344f6df2?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            filename: "listingimage"
        },
        price: 2100,
        location: "Boston",
        country: "United States",
    },
    {
        title: "Garden Cottage",
        description: "small peaceful cottage surrounded by beautiful gardens",
        image: {
            url: "https://images.unsplash.com/photo-1601918774946-25832a4be0d6?q=80&w=2669&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            filename: "listingimage"
        },
        price: 1400,
        location: "Seattle",
        country: "United States",
    },
    {
        title: "Luxury Penthouse",
        description: "premium penthouse with stunning skyline views",
        image: {
            url: "https://plus.unsplash.com/premium_photo-1684338795288-097525d127f0?q=80&w=2671&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            filename: "listingimage"
        },
        price: 5500,
        location: "Los Angeles",
        country: "United States",
    },
    {
        title: "Riverside Cabin",
        description: "cozy cabin located beside a peaceful flowing river",
        image: {
            url: "https://plus.unsplash.com/premium_photo-1684508638760-72ad80c0055f?q=80&w=2671&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            filename: "listingimage"
        },
        price: 1600,
        location: "Denver",
        country: "United States",
    },
    {
        title: "Tropical Villa",
        description: "beautiful tropical villa perfect for a relaxing holiday",
        image: {
            url: "https://plus.unsplash.com/premium_photo-1687960116497-0dc41e1808a2?q=80&w=2671&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            filename: "listingimage"
        },
        price: 3900,
        location: "Honolulu",
        country: "United States",
    },
    {
        title: "Rustic Mountain Home",
        description: "rustic home offering spectacular mountain scenery",
        image: {
            url: "https://images.unsplash.com/photo-1684182309189-a1384f3d7d4c?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            filename: "listingimage"
        },
        price: 2700,
        location: "Vail",
        country: "United States",
    },
    {
        title: "Coastal Retreat",
        description: "peaceful coastal retreat with comfortable interiors",
        image: {
            url: "https://images.unsplash.com/photo-1761782791727-3994283faa88?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            filename: "listingimage"
        },
        price: 2400,
        location: "Santa Barbara",
        country: "United States",
    },
    {
        title: "Urban Studio",
        description: "compact modern studio apartment in a convenient location",
        image: {
            url: "https://images.unsplash.com/photo-1559767949-0faa5c7e9992?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            filename: "listingimage"
        },
        price: 1200,
        location: "Austin",
        country: "United States",
    },
    {
        title: "Lake House",
        description: "spacious lake house perfect for family vacations",
        image: {
            url: "https://images.unsplash.com/photo-1591825729269-caeb344f6df2?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            filename: "listingimage"
        },
        price: 3200,
        location: "Orlando",
        country: "United States",
    },
    {
        title: "Elegant Villa",
        description: "elegant villa with spacious rooms and beautiful outdoor areas",
        image: {
            url: "https://images.unsplash.com/photo-1601918774946-25832a4be0d6?q=80&w=2669&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            filename: "listingimage"
        },
        price: 4600,
        location: "Las Vegas",
        country: "United States",
    }
];

module.exports = { data: sampleListing };
