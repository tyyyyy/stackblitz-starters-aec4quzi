'use client';

import { useState } from 'react';
import FamilyTree from '../components/FamilyTree';
import PersonModal from '../components/PersonModal';
import { familyData } from '../lib/familyData';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSearch = (e) => {
    const value = e.target.value;
    setQuery(value);
    onSearch(value);
  };

  return (
    <div className="relative w-full max-w-md mx-auto mb-8">
      <input
        type="text"
        placeholder="🔍 Search family members..."
        value={query}
        onChange={handleSearch}
        className="w-full px-4 py-3 pl-12 rounded-xl border-2 border-purple-200 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-all duration-300 bg-white shadow-lg"
      />
      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-purple-400 text-lg">
        🔍
      </div>
    </div>
  );
};

export default function Home() {
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handlePersonClick = (person) => {
    setSelectedPerson(person);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedPerson(null);
  };

  const handleSearch = (query) => {
    setSearchQuery(query.toLowerCase());
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 py-8">
      <div className="container mx-auto px-4">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            Wilson Family Tree
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Explore our family history across generations. Click on any family
            member to learn more about their story.
          </p>

          {/* Search Bar */}
          <SearchBar onSearch={handleSearch} />
        </header>

        <main className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 overflow-x-auto border border-white">
          <div className="min-w-max">
            <FamilyTree data={familyData} onPersonClick={handlePersonClick} />
          </div>
        </main>

        <footer className="text-center mt-12 text-gray-600">
          <p className="flex items-center justify-center gap-2">
            Built with ❤️ using Next.js •
            <span className="text-purple-500 font-semibold">
              Family Connections
            </span>
          </p>
        </footer>
      </div>

      <PersonModal
        person={selectedPerson}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </div>
  );
}
