"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { SignedIn, SignedOut, SignInButton, SignOutButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { ArrowRight, Utensils, ChevronLeft, ChevronRight, X, BarChart3 } from "lucide-react";
import { Badge } from "~/components/ui/badge";
import { Search, Filter, Menu } from "lucide-react"
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@radix-ui/react-select";
import { Card, CardContent } from "~/components/ui/card";

// Define the type for team members
type TeamMember = {
  name: string;
  role: string;
  color: string;
  bio: string;
  skills: string[];
  favoritePokemon: string;
  image: string;
};

const getTypeBackground = (type: string) => {
  const backgrounds: { [key: string]: string } = {
    psychic: 'bg-[url("/images/types/psychic-bg.png")]',
    fairy: 'bg-[url("/images/types/fairy-bg.png")]',
    fire: 'bg-[url("/images/types/fire-bg.jpg")]',
    water: 'bg-[url("/images/types/water-bg.png")]',
    grass: 'bg-[url("/images/types/grass-bg.jpg")]',
    electric: 'bg-[url("/images/types/electric-bg.png")]',
    ice: 'bg-[url("/images/types/ice-bg.jpg")]',
    fighting: 'bg-[url("/images/types/fighting-bg.jpg")]',
    poison: 'bg-[url("/images/types/poison-bg.png")]',
    ground: 'bg-[url("/images/types/ground-bg.jpg")]',
    flying: 'bg-[url("/images/types/flying-bg.png")]',
    bug: 'bg-[url("/images/types/bug-bg.png")]',
    rock: 'bg-[url("/images/types/rock-bg.png")]',
    ghost: 'bg-[url("/images/types/ghost-bg.png")]',
    dragon: 'bg-[url("/images/types/dragon-bg.png")]',
    dark: 'bg-[url("/images/types/dark-bg.png")]',
    steel: 'bg-[url("/images/types/steel-bg.jpg")]',
    normal: 'bg-[url("/images/types/normal-bg.png")]'
  };
  return backgrounds[type] || 'bg-[url("/images/types/default-bg.jpg")]';
};

const getTypeTextColor = (type: string) => {
  const colors: { [key: string]: string } = {
    ghost: 'text-purple-200',
    steel: 'text-gray-200',
    poison: 'text-purple-200',
    dark: 'text-gray-200',
  };
  return colors[type] || 'text-white';
};

const getTypeGradientClass = (type: string) => {
  const gradients: { [key: string]: string } = {
    normal: 'bg-gradient-to-r from-gray-400 to-gray-500',
    fire: 'bg-gradient-to-r from-red-500 to-orange-500',
    water: 'bg-gradient-to-r from-blue-400 to-cyan-500',
    electric: 'bg-gradient-to-r from-yellow-400 to-yellow-600',
    grass: 'bg-gradient-to-r from-green-400 to-emerald-500',
    ice: 'bg-gradient-to-r from-cyan-300 to-blue-400',
    fighting: 'bg-gradient-to-r from-orange-500 to-red-600',
    poison: 'bg-gradient-to-r from-purple-500 to-indigo-600',
    ground: 'bg-gradient-to-r from-amber-500 to-orange-500',
    flying: 'bg-gradient-to-r from-sky-400 to-blue-400',
    psychic: 'bg-gradient-to-r from-purple-500 to-pink-600',
    bug: 'bg-gradient-to-r from-lime-400 to-green-500',
    rock: 'bg-gradient-to-r from-amber-600 to-orange-600',
    ghost: 'bg-gradient-to-r from-purple-600 to-indigo-700',
    dragon: 'bg-gradient-to-r from-indigo-500 to-purple-600',
    dark: 'bg-gradient-to-r from-gray-700 to-gray-800',
    steel: 'bg-gradient-to-r from-gray-400 to-slate-500',
    fairy: 'bg-gradient-to-r from-pink-400 to-rose-500'
  };
  return gradients[type.toLowerCase()] || 'bg-gradient-to-r from-gray-400 to-gray-500';
};

export default function HomePage() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null)
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedPokemon, setSelectedPokemon] = useState<any>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [activeEvolution, setActiveEvolution] = useState(0);

  // Your team data array with images
  const teamMembers: TeamMember[] = [
    { 
      name: 'ANDRE', 
      role: 'BACKEND', 
      color: 'red',
      bio: 'Backend wizard specializing in server architecture and API development. Loves optimizing database performance.',
      skills: ['Node.js', 'Python', 'SQL', 'AWS'],
      favoritePokemon: 'Charizard',
      image: '/images/team/andre.png'
    },
    { 
      name: 'PETER', 
      role: 'FRONTEND', 
      color: 'blue',
      bio: 'Frontend expert with a passion for creating smooth user interfaces and pixel-perfect designs.',
      skills: ['React', 'TypeScript', 'CSS', 'Animation'],
      favoritePokemon: 'Pikachu',
      image: '/images/team/peter.png'
    },
    { 
      name: 'LAUREUS', 
      role: 'UI/UX', 
      color: 'yellow',
      bio: 'Creative designer focused on user experience and pixel art aesthetics. Ensures everything looks amazing.',
      skills: ['Figma', 'Illustrator', 'UI Design', 'Pixel Art'],
      favoritePokemon: 'Eevee',
      image: '/images/team/laureus.png'
    },
    { 
      name: 'CHRISTIAN', 
      role: 'DATA GATHERING', 
      color: 'green',
      bio: 'Data enthusiast who collects and organizes Pokémon information. Master of APIs and data structures.',
      skills: ['Data Analysis', 'API Integration', 'Python', 'MongoDB'],
      favoritePokemon: 'Bulbasaur',
      image: '/images/team/christian.png'
    },
    { 
      name: 'KATHLYN', 
      role: 'DATA GATHERING', 
      color: 'pink',
      bio: 'Detail-oriented data specialist ensuring all Pokémon information is accurate and up-to-date.',
      skills: ['Data Validation', 'Research', 'Excel', 'Documentation'],
      favoritePokemon: 'Jigglypuff',
      image: '/images/team/kathlyn.png'
    }
  ];

  // Demo Pokémon data for Gardevoir evolution line
  const demoPokemon = {
    id: 282,
    name: "Gardevoir",
    type: "psychic",
    types: ["Psychic", "Fairy"],
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/282.png",
    description: "It has the power to predict the future. Its power peaks when it is protecting its Trainer.",
    category: "Embrace",
    weight: "48.4 kg",
    height: "1.56 m",
    weaknesses: ["Ghost", "Steel", "Poison"],
    stats: {
      hp: 68,
      defense: 65,
      attack: 65,
      spDef: 115,
      spAtk: 125,
      speed: 80
    },
    evolutions: [
      {
        id: 280,
        name: "Ralts",
        type: "psychic",
        types: ["Psychic", "Fairy"],
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/280.png",
        description: "It is highly attuned to the emotions of people and Pokémon. It hides if it senses hostility.",
        category: "Feeling",
        weight: "6.6 kg",
        height: "0.41 m",
        weaknesses: ["Ghost", "Steel", "Poison"],
        stats: {
          hp: 28,
          defense: 25,
          attack: 25,
          spDef: 45,
          spAtk: 45,
          speed: 40
        }
      },
      {
        id: 281,
        name: "Kirlia",
        type: "psychic",
        types: ["Psychic", "Fairy"],
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/281.png",
        description: "It is said that a Kirlia that is exposed to the positive emotions of its Trainer grows beautiful.",
        category: "Emotion",
        weight: "20.2 kg",
        height: "0.81 m",
        weaknesses: ["Ghost", "Steel", "Poison"],
        stats: {
          hp: 38,
          defense: 35,
          attack: 35,
          spDef: 65,
          spAtk: 65,
          speed: 50
        }
      },
      {
        id: 282,
        name: "Gardevoir",
        type: "psychic",
        types: ["Psychic", "Fairy"],
        image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/282.png",
        description: "It has the power to predict the future. Its power peaks when it is protecting its Trainer.",
        category: "Embrace",
        weight: "48.4 kg",
        height: "1.56 m",
        weaknesses: ["Ghost", "Steel", "Poison"],
        stats: {
          hp: 68,
          defense: 65,
          attack: 65,
          spDef: 115,
          spAtk: 125,
          speed: 80
        }
      }
    ]
  };

  // Function to handle card click
  const handleCardClick = (pokemon: any) => {
    setSelectedPokemon(pokemon);
    setActiveEvolution(2); // Start with the final evolution (Gardevoir)
    setIsDialogOpen(true);
  };

  // Function to handle evolution click in dialog
  const handleEvolutionClick = (index: number) => {
    setActiveEvolution(index);
  };

  // Pagination
  const cardsPerPage = 6;
  const totalPages = 15;
  const totalCards = cardsPerPage * totalPages;

  // Individual Pokémon Card Component
  const PokemonCard = ({ pokemon, onClick }: { pokemon: any; onClick: () => void }) => {
    const [isHovered, setIsHovered] = useState(false);

    const typeGradients: { [key: string]: string } = {
      electric: 'from-yellow-400 to-yellow-600',
      fire: 'from-red-500 to-orange-500',
      water: 'from-blue-400 to-cyan-500',
      grass: 'from-green-400 to-emerald-500',
      psychic: 'from-purple-500 to-pink-600',
      fairy: 'from-pink-400 to-rose-500',
      ice: 'from-cyan-300 to-blue-400',
      fighting: 'from-orange-500 to-red-600',
      poison: 'from-purple-500 to-indigo-600',
      ground: 'from-amber-500 to-orange-500',
      flying: 'from-sky-400 to-blue-400',
      bug: 'from-lime-400 to-green-500',
      rock: 'from-amber-600 to-orange-600',
      ghost: 'from-purple-600 to-indigo-700',
      dragon: 'from-indigo-500 to-purple-600',
      dark: 'from-gray-700 to-gray-800',
      steel: 'from-gray-400 to-slate-500',
      normal: 'from-gray-400 to-gray-500'
    };

    return (
      <div 
        className="group cursor-pointer transform transition-all duration-300 hover:scale-105"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={onClick}
      >
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 overflow-hidden transition-all duration-300 hover:bg-white/15 hover:border-white/30 hover:shadow-2xl h-full">
          {/* Card Header with Gradient */}
          <div className={`h-2 bg-gradient-to-r ${typeGradients[pokemon.type] || 'from-gray-400 to-gray-500'}`}></div>
          
          <div className="p-6">
            {/* Pokémon Info */}
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-white font-bold text-lg capitalize">{pokemon.name}</h3>
                <p className="text-white/60 text-sm">#{pokemon.id.toString().padStart(3, '0')}</p>
              </div>
              <span className={`px-3 py-1 text-white text-xs font-medium rounded-full bg-white/20 backdrop-blur-sm capitalize`}>
                {pokemon.type}
              </span>
            </div>
            
            {/* Pokémon Image */}
            <div className="relative mb-4">
              <div className="w-32 h-32 mx-auto bg-white/5 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/10">
                <img
                  src={pokemon.image}
                  alt={pokemon.name}
                  className="w-24 h-24 object-contain transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              
              {/* Hover Effect */}
              {isHovered && (
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl flex items-center justify-center">
                  <div className="bg-black/50 rounded-full p-3 backdrop-blur-sm">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-2 text-center">
              <div className="bg-white/5 rounded-lg p-2 backdrop-blur-sm">
                <div className="text-white font-bold text-sm">{pokemon.stats.hp}</div>
                <div className="text-white/60 text-xs">HP</div>
              </div>
              <div className="bg-white/5 rounded-lg p-2 backdrop-blur-sm">
                <div className="text-white font-bold text-sm">{pokemon.stats.attack}</div>
                <div className="text-white/60 text-xs">ATK</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const PokemonCardGrid = () => {
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isFilterDropdownOpen, setIsFilterDropdownOpen] = useState(false);

  const pokemonTypes = [
    "Normal", "Fire", "Water", "Elctrc", "Grass", "Ice", 
    "Fghtng", "Poison", "Ground", "Flying", "Psychc", 
    "Bug", "Rock", "Ghost", "Dragon", "Dark", "Steel", "Fairy"
  ];

    useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const filterDropdown = document.getElementById('filter-dropdown');
      const filterButton = document.getElementById('filter-button');
      
      if (filterDropdown && filterButton && 
          !filterDropdown.contains(event.target as Node) && 
          !filterButton.contains(event.target as Node)) {
        setIsFilterDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleType = (type: string) => {
    setSelectedTypes(prev =>
      prev.includes(type)
        ? prev.filter(t => t !== type)
        : [...prev, type]
    );
  };

  return (
<div 
  className="min-h-screen"
  style={{ 
    backgroundImage: 'url(/images/random/bg5.jpg)', 
    backgroundSize: 'cover', 
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed'
  }}
>
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          <div className="flex-1">
            <h1 className="text-4xl font-bold text-white mb-5 mt-4">PokéDex</h1>
            <p className="text-gray-300">Discover and explore all Pokémon</p>
          </div>
          
          {/* Search and Filter Bar */}
          <div className="w-full lg:w-auto flex flex-col sm:flex-row gap-4">
            {/* Search Bar */}
            <div className="flex-1 lg:w-96">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Search Pokémon by name or number..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-white/10 border-white/20 text-white placeholder-gray-400 h-12 text-lg"
                />
              </div>
            </div>

            {/* Filter Dropdown */}
            <div className="relative">
              <Button
                onClick={() => setIsFilterDropdownOpen(!isFilterDropdownOpen)}
                className="bg-white/10 border-white/20 text-white hover:bg-white/20 h-12 px-4"
              >
                <Filter className="w-4 h-4 mr-2" />
                Filter by Type
                {selectedTypes.length > 0 && (
                  <Badge className="ml-2 bg-amber-500 text-white">
                    {selectedTypes.length}
                  </Badge>
                )}
              </Button>

              {/* Dropdown Content */}
          {isFilterDropdownOpen && (
  <div className="absolute top-full right-0 mt-2 w-72 bg-slate-800 border border-white/20 rounded-2xl shadow-2xl z-50 max-h-96 overflow-y-auto">
    <div className="p-3">
      {/* Dropdown Header */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-white font-bold text-base">Filter by Type</h3>
        <div className="flex gap-2">
          {selectedTypes.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelectedTypes([])}
              className="text-gray-400 hover:text-white text-xs"
            >
              Clear All
            </Button>
          )}
          <button
            onClick={() => setIsFilterDropdownOpen(false)}
            className="text-gray-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Type Grid */}
      <div className="grid grid-cols-3 gap-1.5">
        {pokemonTypes.map((type) => (
          <button
            key={type}
            onClick={() => toggleType(type)}
            className={`p-2 rounded-lg border transition-all duration-200 text-xs font-medium capitalize ${
              selectedTypes.includes(type)
                ? `${getTypeGradientClass(type)} text-white border-white/50 shadow scale-105`
                : 'bg-white/5 text-gray-300 border-white/10 hover:bg-white/10 hover:border-white/20'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Active Filters */}
      {selectedTypes.length > 0 && (
        <div className="mt-3 pt-3 border-t border-white/10">
          <h4 className="text-white font-semibold mb-1.5 text-sm">Active Filters</h4>
          <div className="flex flex-wrap gap-1.5">
            {selectedTypes.map((type) => (
              <div
                key={type}
                className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getTypeGradientClass(type)} text-white border border-white/30 flex items-center gap-1`}
              >
                {type}
                <button
                  onClick={() => toggleType(type)}
                  className="hover:scale-110 transition-transform"
                >
                  <X className="w-2.5 h-2.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  </div>
)}
            </div>
          </div>
        </div>

        {/* Active Filters Display */}
        {selectedTypes.length > 0 && (
          <div className="mt-4 flex items-center gap-2 flex-wrap">
            <span className="text-white text-sm">Active filters:</span>
            {selectedTypes.map((type) => (
              <div
                key={type}
                className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${getTypeGradientClass(type)} text-white border border-white/30 flex items-center gap-2`}
              >
                {type}
                <button
                  onClick={() => toggleType(type)}
                  className="hover:scale-110 transition-transform"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Main Content - Full width now */}
      <div className="max-w-7xl mx-auto">
      
        {/* <div className="mb-6 text-center p-4 bg-white/5 rounded-xl border border-white/10">
          <p className="text-gray-300 text-lg">
            Showing <span className="text-white font-bold">6</span> of{" "}
            <span className="text-white font-bold">898</span> Pokémon
          </p>
        </div> */}

        {/* Pokémon Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-6 mb-8">
          {/* Example Card */}
          <PokemonCard 
            pokemon={demoPokemon}
            onClick={() => handleCardClick(demoPokemon)}
          />
          
          {/* Empty state cards */}
          {Array.from({ length: cardsPerPage - 1 }).map((_, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-6 flex flex-col items-center justify-center min-h-[300px] animate-pulse"
            >
              <div className="w-24 h-24 bg-white/10 rounded-full mb-4"></div>
              <div className="h-4 bg-white/10 rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-white/10 rounded w-1/2"></div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center items-center gap-4">
          <Button
            variant="outline"
            className="bg-white/10 border-white/20 text-white hover:bg-white/20"
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>
          
          <div className="flex items-center gap-2">
            {Array.from({ length: Math.min(5, totalPages) }).map((_, index) => {
              const page = index + 1;
              return (
                <Button
                  key={page}
                  variant={currentPage === page ? "default" : "outline"}
                  className={`${
                    currentPage === page 
                      ? "bg-blue-600 text-white" 
                      : "bg-white/10 border-white/20 text-white hover:bg-white/20"
                  } w-10 h-10 p-0`}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </Button>
              );
            })}
            {totalPages > 5 && <span className="text-white mx-2">...</span>}
          </div>
          
          <Button
            variant="outline"
            className="bg-white/10 border-white/20 text-white hover:bg-white/20"
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            Next
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>

        {/* Pokémon Dialog */}
        {isDialogOpen && selectedPokemon && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-lg z-50 flex items-center justify-center p-4">
            <div className={`${getTypeBackground(selectedPokemon.evolutions[activeEvolution].type)} rounded-3xl border-2 border-white/30 max-w-6xl w-full max-h-[90vh] overflow-hidden relative flex flex-col bg-cover bg-center`}>
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10 bg-repeat-round" style={{ 
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.2' fill-rule='evenodd'%3E%3Ccircle cx='3' cy='3' r='3'/%3E%3Ccircle cx='13' cy='13' r='3'/%3E%3C/g%3E%3C/svg%3E")` 
              }}></div>
              
              {/* Close Button */}
              <button
                onClick={() => setIsDialogOpen(false)}
                className="absolute top-4 right-4 z-10 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full w-10 h-10 flex items-center justify-center transition-all duration-200 group"
              >
                <X className="w-6 h-6 text-white group-hover:scale-110" />
              </button>

              {/* Main Content - Fixed height to allow bottom section */}
              <div className="grid grid-cols-1 lg:grid-cols-2 flex-1 min-h-0">
                {/* Left Column - Image */}
                <div className="relative p-6 flex flex-col justify-center">
                  <div className="relative z-10">
                    {/* Pokémon Image - Smaller to fit better */}
                    <div className="w-64 h-64 mx-auto relative mb-4">
                      <img
                        src={selectedPokemon.evolutions[activeEvolution].image}
                        alt={selectedPokemon.evolutions[activeEvolution].name}
                        className="w-full h-full object-contain drop-shadow-2xl"
                      />
                    </div>
                    
                    {/* Pokémon Name and Number */}
                    <div className="text-center">
                      <h2 className="text-3xl font-bold text-white mb-1 capitalize">
                        {selectedPokemon.evolutions[activeEvolution].name}
                      </h2>
                      <p className="text-white/80 text-lg">
                        #{selectedPokemon.evolutions[activeEvolution].id.toString().padStart(3, '0')}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Column - Info */}
                <div className="bg-white/10 backdrop-blur-xl p-6 border-l border-white/20 overflow-y-auto">
                  <div className="h-full">
                    {/* Description */}
                    <div className="mb-6">
                      <p className="text-white/90 text-lg leading-relaxed">
                        {selectedPokemon.evolutions[activeEvolution].description}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      {/* Left Info Column */}
                      <div className="space-y-4">
                        {/* Stats */}
                        <div>
                          <h3 className="text-white font-bold text-lg mb-3 flex items-center gap-2">
                            <BarChart3 className="w-4 h-4" />
                            STATS
                          </h3>
                          <div className="space-y-2 bg-white/5 rounded-lg p-3">
                            {Object.entries(selectedPokemon.evolutions[activeEvolution].stats).map(([stat, value]) => (
                              <div key={stat} className="flex items-center justify-between text-sm">
                                <span className="text-white/80 capitalize w-16">
                                  {stat.replace(/([A-Z])/g, ' $1').trim()}
                                </span>
                                <div className="flex items-center gap-2 flex-1 max-w-28">
                                  <span className="text-white font-bold w-6 text-right text-xs">{value as number}</span>
                                  <div className="flex-1 bg-white/20 rounded-full h-1.5">
                                    <div 
                                      className="h-1.5 rounded-full bg-white transition-all duration-500"
                                      style={{ width: `${((value as number) / 150) * 100}%` }}
                                    ></div>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Weaknesses */}
                        <div>
                          <h3 className="text-white font-bold text-lg mb-2">WEAKNESSES</h3>
                          <div className="flex flex-wrap gap-1">
                            {selectedPokemon.evolutions[activeEvolution].weaknesses?.map((type: string) => (
                              <span key={type} className={`px-2 py-1 text-white text-xs font-bold rounded-full bg-white/20 backdrop-blur-sm capitalize ${getTypeTextColor(type)}`}>
                                {type}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Right Info Column */}
                      <div className="space-y-4">
                        {/* Type */}
                        <div>
                          <h3 className="text-white font-bold text-lg mb-2">TYPE</h3>
                          <div className="flex flex-col gap-1">
                            {selectedPokemon.evolutions[activeEvolution].types?.map((type: string) => (
                              <span key={type} className={`px-3 py-1 text-white font-bold rounded-lg capitalize ${getTypeGradientClass(type)} border border-white/30 text-center text-sm`}>
                                {type}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Category */}
                        <div>
                          <h3 className="text-white font-bold text-lg mb-1">CATEGORY</h3>
                          <p className="text-white/80 text-sm bg-white/5 rounded-lg p-2">
                            {selectedPokemon.evolutions[activeEvolution].category}
                          </p>
                        </div>

                        {/* Weight & Height */}
                        <div className="grid grid-cols-2 gap-3">
                          <div className="bg-white/5 rounded-lg p-2">
                            <h3 className="text-white font-bold text-sm mb-1">WEIGHT</h3>
                            <p className="text-white/80 text-sm">
                              {selectedPokemon.evolutions[activeEvolution].weight}
                            </p>
                          </div>
                          <div className="bg-white/5 rounded-lg p-2">
                            <h3 className="text-white font-bold text-sm mb-1">HEIGHT</h3>
                            <p className="text-white/80 text-sm">
                              {selectedPokemon.evolutions[activeEvolution].height}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Evolution Navigation - Bottom - Fixed height */}
              <div className="border-t border-white/20 bg-black/30 backdrop-blur-sm p-4 mt-auto">
                <h3 className="text-white font-bold text-lg mb-3 text-center">EVOLUTION</h3>
                <div className="flex justify-center items-center gap-6">
                  {selectedPokemon.evolutions.map((evolution: any, index: number) => (
                    <button
                      key={evolution.id}
                      onClick={() => handleEvolutionClick(index)}
                      className={`flex flex-col items-center group transition-all duration-200 ${
                        activeEvolution === index ? 'scale-110' : 'opacity-70 hover:opacity-100 hover:scale-105'
                      }`}
                    >
                      {/* Evolution Level */}
                      <div className="text-white/80 text-xs mb-1 font-semibold">
                        {index === 0 ? "Lv 116" : index === 1 ? "Lv 136" : "Final"}
                      </div>
                      
                      {/* Evolution Image */}
                      <div className={`w-16 h-16 rounded-full border-2 ${
                        activeEvolution === index ? 'border-white bg-white/20' : 'border-white/30 bg-white/10'
                      } p-1 transition-all duration-200 group-hover:border-white`}>
                        <img
                          src={evolution.image}
                          alt={evolution.name}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      
                      {/* Evolution Name */}
                      <div className={`mt-1 font-semibold capitalize text-sm ${
                        activeEvolution === index ? 'text-white' : 'text-white/70'
                      }`}>
                        {evolution.name}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <>
   <SignedOut>
      <main className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900 overflow-hidden font-geist-sans">
        {/* Pixel Art Navigation */}
        <nav className="fixed top-0 w-full bg-gray-800/95 border-b-4 border-gray-600 z-50 pixel-corners">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
          
                <div className="flex items-center group cursor-pointer">
                <div className="flex-shrink-0 flex items-center">
                  <div className="w-10 h-10 relative group-hover:scale-110 transition-transform duration-200 pixel-corners-sm overflow-hidden border-2 border-red-300">
                  <Image
                    src="/pikachu.png"
                    alt="Pikachu Logo"
                    width={40}
                    height={40}
                    className="object-cover"
                  />
                  </div>
                  <span className="ml-3 text-2xl font-bold text-white pixel-text">
                  POKÉPORTAL
                  </span>
                </div>
                </div>

              {/* Desktop Menu - Pixel Style */}
              <div className="hidden md:flex items-center space-x-2">
                {[
                  { name: 'HOME', href: '#home' },
                  { name: 'FEATURES', href: '#features' },
                  { name: 'POKÉPORTAL', href: '#POKÉPORTAL' },
                  { name: 'ABOUT', href: '#about' },
                ].map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="px-4 py-2 text-sm font-bold text-white bg-gray-700 border-2 border-gray-500 hover:border-red-500 hover:bg-gray-600 transition-all duration-200 pixel-corners-sm pixel-text"
                  >
                    {item.name}
                  </a>
                ))}
                <SignInButton mode="modal">

                  <button className="ml-4 bg-red-500 text-white px-6 py-2 text-sm font-bold border-2 border-red-300 hover:border-white hover:scale-105 transition-all duration-200 pixel-corners-sm pixel-text">
                    START GAME
                  </button>
                </SignInButton>
              </div>

              {/* Mobile Menu Button - Pixel Style */}
              <div className="md:hidden">
                <button className="p-2 bg-gray-700 border-2 border-gray-500 hover:border-gray-300 transition-colors duration-200 pixel-corners-sm">
                  <div className="w-6 h-1 bg-white mb-1 pixel-corners-xs"></div>
                  <div className="w-6 h-1 bg-white mb-1 pixel-corners-xs"></div>
                  <div className="w-6 h-1 bg-white pixel-corners-xs"></div>
                </button>
              </div>
            </div>
          </div>
        </nav>

      {/* Hero Section */}
<section id="home" className="relative min-h-screen flex items-center justify-center pt-16" style={{ backgroundImage: 'url(/images/random/bg.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
  {/* Overlay for better readability */}
  <div className="absolute inset-0 bg-black/60"></div>
  <div className="absolute inset-0 bg-grid-pattern opacity-15"></div>

  {/* Floating Pokémon */}
  {/* <div className="absolute top-20 left-10 animate-pixel-bounce">
    <div className="pixel-art-container">
      <img
        src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png"
        alt="Pikachu"
        className="w-32 h-32 pixelated hover:scale-110 transition-transform duration-300" />
    </div>
  </div>
  <div className="absolute bottom-20 right-10 animate-pixel-bounce" style={{ animationDelay: '1s' }}>
    <div className="pixel-art-container">
      <img
        src="https://raw.githubupnpm devsercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png"
        alt="Charizard"
        className="w-36 h-36 pixelated hover:scale-110 transition-transform duration-300" />
    </div>
  </div> */}

  {/* Main Content */}
  <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
  
    {/* Badge */}
    <div className="inline-flex items-center px-4 py-2 bg-yellow-400 border-2 border-yellow-200 mb-8 pixel-corners-sm animate-pixel-pop">
      <div className="w-3 h-3 bg-red-500 mr-2 pixel-corners-xs"></div>
      <span className="text-sm font-bold text-gray-900 pixel-text">POKÉMON MASTER EDITION</span>
    </div>

    {/* Main Title */}
    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 animate-pixel-slide">
      <span className="text-yellow-400 pixel-text-outline">
        POKÉ
      </span>
      <span className="text-red-500 pixel-text-outline">
        PORTAL
      </span>
    </h1>

    {/* Description */}
    <p className="text-xl md:text-2xl text-white mb-12 max-w-3xl mx-auto leading-relaxed pixel-text animate-pixel-fade">
      CATCH 'EM ALL IN 8-BIT GLORY!
      <span className="text-yellow-400 font-bold"> YOUR PIXEL JOURNEY BEGINS!</span>
    </p>

    {/* Buttons */}
    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-pixel-fade">
      <button className="group relative bg-red-500 text-white font-bold py-4 px-8 border-2 border-red-300 hover:border-white transform hover:scale-105 transition-all duration-200 pixel-corners">
        <span className="relative z-10 pixel-text">EXPLORE POKÉPORTAL</span>
        <div className="absolute inset-0 bg-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pixel-corners"></div>
      </button>

      <SignInButton>
        <button className="group bg-gray-700 text-white font-bold py-4 px-8 border-2 border-gray-500 hover:border-gray-300 transform hover:scale-105 transition-all duration-200 pixel-corners">
          <span className="pixel-text">VIEW DEMO</span>
        </button>
      </SignInButton>
    </div>

    {/* Stats */}
    <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mt-16 animate-pixel-fade">
      {[
        { number: '898+', label: 'POKÉMON' },
        { number: '18', label: 'TYPES' },
        { number: '100K+', label: 'TRAINERS' },
      ].map((stat) => (
        <div key={stat.label} className="text-center bg-gray-800/80 p-4 border-2 border-gray-600 pixel-corners backdrop-blur-sm">
          <div className="text-2xl md:text-3xl font-bold text-yellow-400 pixel-text">
            {stat.number}
          </div>
          <div className="text-sm text-gray-300 font-bold pixel-text">{stat.label}</div>
        </div>
      ))}
    </div>
  </div>
</section>


        {/* Features Section - Pixel Cards */}
        <section id="features" className="py-24 bg-gray-800 relative">
          <div className="absolute inset-0 bg-dot-pattern opacity-5"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-black mb-6 text-yellow-400 pixel-text-outline">
                PIXEL FEATURES
              </h2>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto pixel-text">
                BECOME A POKÉMON MASTER WITH RETRO-STYLE TOOLS
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {[
                {
                  icon: '🔍',
                  title: 'PIXEL SEARCH',
                  description: 'FIND POKÉMON WITH OUR 8-BIT SEARCH SYSTEM. TYPE, ABILITY, GENERATION FILTERS.',
                  color: 'blue'
                },
                {
                  icon: '⚡',
                  title: 'BATTLE MODE',
                  description: 'REAL-TYPE MATCHUPS, DAMAGE CALCS, AND RETRO BATTLE STRATEGIES.',
                  color: 'red'
                },
                {
                  icon: '📊',
                  title: 'PIXEL STATS',
                  description: 'TRACK STATS, EVOLUTIONS, AND RANKINGS IN TRUE PIXEL STYLE.',
                  color: 'green'
                }
              ].map((feature) => (
                <div
                  key={feature.title}
                  className="group relative bg-gray-700 p-8 border-4 border-gray-600 hover:border-yellow-400 transition-all duration-300 transform hover:-translate-y-2 pixel-corners"
                >
                  <div className={`w-16 h-16 bg-${feature.color}-500 border-2 border-${feature.color}-300 flex items-center justify-center text-2xl mb-6 pixel-corners-sm group-hover:scale-110 transition-transform duration-300`}>
                    {feature.icon}
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-4 pixel-text">{feature.title}</h3>
                  <p className="text-gray-300 leading-relaxed pixel-text">{feature.description}</p>
                  <SignInButton mode="modal">
                    <button className="mt-6 flex items-center text-sm font-bold text-yellow-400 group-hover:text-yellow-300 transition-colors duration-300 pixel-text">
                      PRESS START
                      <span className="ml-2 text-red-400">▶</span>
                    </button>
                  </SignInButton>

                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="POKÉPORTAL" className="py-24 relative overflow-hidden" style={{ backgroundImage: 'url(/images/random/lowerbg.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
          <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="text-center mb-16">
              
              <h2 className="text-4xl md:text-5xl font-black mb-6 text-yellow-400 pixel-text-outline">
                PIXEL POKÉPORTAL
              </h2>
              <p className="text-xl text-gray-300 pixel-text">DISCOVER FAN FAVORITES IN 8-BIT</p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  id: 25,
                  name: 'PIKACHU',
                  types: ['ELECTRIC'],
                  color: 'yellow'
                },
                {
                  id: 6,
                  name: 'CHARIZARD',
                  types: ['FIRE', 'FLYING'],
                  color: 'orange'
                },
                {
                  id: 150,
                  name: 'MEWTWO',
                  types: ['PSYCHIC'],
                  color: 'purple'
                },
                {
                  id: 94,
                  name: 'GENGAR',
                  types: ['GHOST', 'POISON'],
                  color: 'indigo'
                }
              ].map((pokemon) => (
                <div
                  key={pokemon.id}
                  className="group relative bg-gray-800 p-6 border-4 border-gray-700 hover:border-red-500 transition-all duration-300 transform hover:-translate-y-2 cursor-pointer pixel-corners"
                >
                  <div className="relative z-10">
                    <div className="w-full aspect-square bg-gray-900 border-2 border-gray-600 flex items-center justify-center p-4 mb-4 pixel-corners-sm">
                      <img
                        src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`}
                        alt={pokemon.name}
                        className="w-32 h-32 pixelated group-hover:scale-110 transition-transform duration-300" />
                    </div>

                    <h3 className="text-xl font-bold text-white mb-2 text-center pixel-text">{pokemon.name}</h3>

                    <div className="flex justify-center gap-2">
                      {pokemon.types.map((type) => (
                        <span
                          key={type}
                          className="px-3 py-1 text-xs font-bold bg-gray-700 text-white border border-gray-500 pixel-corners-xs pixel-text"
                        >
                          {type}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* View All Button */}
            <div className="text-center mt-12">
              <SignInButton mode="modal">
                <button className="bg-gray-700 text-white font-bold py-4 px-8 border-2 border-gray-500 hover:border-yellow-400 hover:scale-105 transition-all duration-200 pixel-corners pixel-text">
                  VIEW ALL POKÉMON
                </button>
              </SignInButton>
            </div>
          </div>
        </section>

        {/* About Section - Pixel Style */}
        <section id="about" className="py-24 bg-gray-900 relative overflow-hidden border-t-4 border-blue-500">
          <div className="absolute inset-0 bg-pixel-grid opacity-5"></div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black mb-6 text-yellow-400 pixel-text-outline">
                ABOUT POKÉPORTAL
              </h2>
              <p className="text-xl text-gray-300 pixel-text">THE ULTIMATE 8-BIT POKÉMON EXPERIENCE</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Left Column - Story */}
              <div className="space-y-6">
                <div className="bg-gray-800 p-8 border-4 border-gray-700 pixel-corners">
                  <h3 className="text-2xl font-bold text-yellow-400 mb-4 pixel-text">OUR MISSION</h3>
                  <p className="text-gray-300 leading-relaxed pixel-text mb-4">
                    POKÉPORTAL WAS BORN FROM A LOVE OF RETRO GAMING AND POKÉMON. WE BELIEVE EVERY TRAINER DESERVES AN AUTHENTIC 8-BIT EXPERIENCE WHILE HAVING ACCESS TO MODERN FEATURES.
                  </p>
                  <p className="text-gray-300 leading-relaxed pixel-text">
                    OUR GOAL: CREATE THE DEFINITIVE PIXEL-STYLE POKÉMON PLATFORM THAT HONORS THE CLASSICS WHILE PUSHING THE BOUNDARIES OF WHAT'S POSSIBLE.
                  </p>
                </div>

                <div className="bg-gray-800 p-8 border-4 border-red-600 pixel-corners">
                  <h3 className="text-2xl font-bold text-red-400 mb-4 pixel-text">WHAT MAKES US UNIQUE</h3>
                  <div className="space-y-3">
                    {[
                      'TRUE PIXEL-ART DESIGN',
                      'RETRO GAMEPLAY MECHANICS',
                      'MODERN FEATURES WITH 8-BIT SOUL',
                      'COMMUNITY-DRIVEN DEVELOPMENT'
                    ].map((item, index) => (
                      <div key={index} className="flex items-center">
                        <div className="w-4 h-4 bg-green-500 border border-green-300 mr-3 pixel-corners-xs"></div>
                        <span className="text-gray-300 font-bold pixel-text">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column - Team */}
              <div className="space-y-6">
                <div className="bg-gray-800 p-8 border-4 border-purple-600 pixel-corners">
                  <h3 className="text-2xl font-bold text-purple-400 mb-6 pixel-text">DEVELOPMENT TEAM</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {teamMembers.map((member) => (
                      <div
                        key={member.name}
                        className="text-center bg-gray-700 p-4 border-2 border-gray-600 pixel-corners-sm cursor-pointer transform hover:scale-105 hover:border-yellow-400 transition-all duration-200"
                        onClick={() => setSelectedMember(member)}
                      >
                        {/* Team Member Image */}
                        <div className="w-16 h-16 mx-auto mb-2 border-2 border-gray-500 pixel-corners-sm overflow-hidden bg-gray-600">
                          <Image
                            src={member.image}
                            alt={member.name}
                            width={64}
                            height={64}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              // Fallback to colored placeholder if image fails to load
                              const target = e.target as HTMLImageElement;
                              target.style.display = 'none';
                              const fallback = target.nextElementSibling as HTMLElement;
                              if (fallback) fallback.style.display = 'flex';
                            } } />
                          <div className={`w-full h-full bg-${member.color}-500 border-2 border-${member.color}-300 pixel-corners-xs flex items-center justify-center text-white font-bold text-xl`} style={{ display: 'none' }}>
                            {member.name.charAt(0)}
                          </div>
                        </div>
                        <div className="text-yellow-400 font-bold pixel-text text-xs">
                          {member.name}
                        </div>
                        <div className="text-gray-400 pixel-text text-xs">
                          {member.role}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Technology Stack */}
            <div className="mt-16 bg-gray-800 p-8 border-4 border-yellow-500 pixel-corners">
              <h3 className="text-2xl font-bold text-yellow-400 mb-6 text-center pixel-text">TECHNOLOGY STACK</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                {[
                  { name: 'TYPESCRIPT', color: 'white' },
                  { name: 'TAILWIND', color: 'cyan' },
                  { name: 'POKEAPI', color: 'red' },
                  { name: 'GITHUB', color: 'yellow' }
                ].map((tech) => (
                  <div key={tech.name} className="bg-gray-700 p-4 border-2 border-gray-600 hover:border-gray-400 transition-all duration-200 pixel-corners-sm">
                    <div className="text-gray-300 font-bold pixel-text">{tech.name}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>


        {/* Footer - Pixel Style */}
        <footer className="bg-gray-900 text-white py-16 border-t-4 border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="flex items-center justify-center mb-8">
                <div className="w-12 h-12 bg-red-500 border-2 border-red-300 flex items-center justify-center pixel-corners-sm">
                  <div className="w-4 h-4 bg-white pixel-corners-xs"></div>
                </div>
                <span className="ml-3 text-2xl font-bold text-yellow-400 pixel-text">
                  POKÉPORTAL
                </span>
              </div>

              <p className="text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed pixel-text">
                THE ULTIMATE RETRO POKÉMON PLATFORM FOR 8-BIT TRAINERS.
                CATCH 'EM ALL IN PIXEL PERFECTION!
              </p>

              <div className="flex justify-center space-x-8 mb-8">
                {['FEATURES', 'POKÉDEX', 'ABOUT', 'GUIDE', 'CONTACT'].map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="text-gray-400 hover:text-yellow-400 transition-colors duration-200 font-bold pixel-text"
                  >
                    {item}
                  </a>
                ))}
              </div>


            </div>
          </div>
        </footer>

        {/* Member Modal */}
        {selectedMember && (
          <div
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedMember(null)}
          >
            <div
              className="bg-gray-800 border-4 border-yellow-400 pixel-corners w-full max-w-md relative"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex-shrink-0">
                    {/* Larger Team Member Image in Modal */}
                    <div className="w-20 h-20 bg-gray-700 border-2 border-gray-600 pixel-corners-sm overflow-hidden">
                      <Image
                        src={selectedMember.image}
                        alt={selectedMember.name}
                        width={80}
                        height={80}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          // Fallback to colored placeholder if image fails to load
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                          const fallback = target.nextElementSibling as HTMLElement;
                          if (fallback) fallback.style.display = 'flex';
                        } } />
                      <div className={`w-full h-full bg-${selectedMember.color}-500 border-2 border-${selectedMember.color}-300 pixel-corners-xs flex items-center justify-center text-white font-bold text-2xl`} style={{ display: 'none' }}>
                        {selectedMember.name.charAt(0)}
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-yellow-400 font-bold pixel-text text-sm mb-1">{selectedMember.name}</h4>
                    <p className="text-gray-300 pixel-text text-xs mb-2">{selectedMember.role}</p>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-400 pixel-text text-xs">Favorite:</span>
                      <span className="text-red-400 pixel-text text-xs">{selectedMember.favoritePokemon}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedMember(null)}
                    className="text-gray-400 hover:text-white pixel-text text-lg"
                  >
                    ✕
                  </button>
                </div>

                {/* Bio */}
                <div className="mb-4">
                  <p className="text-gray-300 pixel-text text-xs leading-relaxed">
                    {selectedMember.bio}
                  </p>
                </div>

                {/* Skills */}
                <div className="mb-4">
                  <h5 className="text-green-400 font-bold pixel-text text-xs mb-2">SKILLS:</h5>
                  <div className="flex flex-wrap gap-1">
                    {selectedMember.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-2 py-1 bg-gray-700 border border-gray-600 text-gray-300 pixel-text text-xs pixel-corners-xs"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Stats Bar */}
                <div className="bg-gray-700 p-3 border-2 border-gray-600 pixel-corners-sm">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-cyan-400 pixel-text text-xs">CODING LEVEL</span>
                    <span className="text-yellow-400 pixel-text text-xs">85%</span>
                  </div>
                  <div className="w-full bg-gray-600 border border-gray-500 pixel-corners-xs h-3">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 pixel-corners-xs transition-all duration-1000"
                      style={{ width: '85%' }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      

      </main>
    </SignedOut>

      <SignedIn>
        {/* Navigation */}
        <nav className="sticky top-0 w-full bg-slate-800/95 backdrop-blur-lg border-b-2 border-amber-400/30 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <div className="flex-shrink-0 flex items-center">
                  <div className="w-10 h-10 relative overflow-hidden rounded-lg bg-gradient-to-r from-amber-400 to-orange-500">
                    <Image
                      src="/pikachu.png"
                      alt="Pikachu Logo"
                      width={40}
                      height={40}
                      className="object-cover"
                    />
                  </div>
                  <span className="ml-3 text-2xl font-bold text-white">
                    POKÉDEX
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <SignOutButton>
                  <button className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-6 py-2 rounded-xl font-semibold transition-all duration-200 hover:scale-105 shadow-lg">
                    Sign Out
                  </button>
                </SignOutButton>
                <UserButton />
              </div>
            </div>
          </div>
        </nav>
        <PokemonCardGrid />
      </SignedIn>
    </>
  );
}