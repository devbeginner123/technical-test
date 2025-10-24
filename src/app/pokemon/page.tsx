'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '../components/Navbar';

interface Ability {
  name: string;
  url: string;
}

interface AbilityListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Ability[];
}

interface EffectEntry {
  effect: string;
  language: {
    name: string;
    url: string;
  };
  short_effect: string;
}

interface AbilityDetail {
  id: number;
  name: string;
  effect_entries: EffectEntry[];
  flavor_text_entries: any[];
  generation: any;
  names: any[];
  pokemon: any[];
}

export default function PokemonAbilities() {
  const [abilities, setAbilities] = useState<Ability[]>([]);
  const [selectedAbility, setSelectedAbility] = useState<AbilityDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch abilities list
  const fetchAbilities = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('https://pokeapi.co/api/v2/ability');
      const data: AbilityListResponse = await response.json();
      setAbilities(data.results);
    } catch (err) {
      setError('Failed to fetch abilities');
      console.error('Error fetching abilities:', err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch ability details
  const fetchAbilityDetails = async (abilityName: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/ability/${abilityName}`);
      const data: AbilityDetail = await response.json();
      setSelectedAbility(data);
    } catch (err) {
      setError('Failed to fetch ability details');
      console.error('Error fetching ability details:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAbilities();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
       <Navbar/>
      <div className="py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Pokemon Abilities</h1>
            <p className="text-gray-600">Fetch and display Pokemon abilities from PokeAPI</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Abilities List */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-gray-900">Abilities List</h2>
                <button
                  onClick={fetchAbilities}
                  disabled={loading}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
                >
                  {loading ? 'Loading...' : 'Refresh'}
                </button>
              </div>

              {error && (
                <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                  {error}
                </div>
              )}

              {loading && !abilities.length ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
              ) : (
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {abilities.map((ability, index) => (
                    <div
                      key={ability.name}
                      onClick={() => fetchAbilityDetails(ability.name)}
                      className="p-3 border border-gray-200 rounded-md hover:bg-gray-50 cursor-pointer transition-colors"
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-gray-900">
                          {index + 1}. {ability.name}
                        </span>
                        <span className="text-sm text-gray-500">Click to view details</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Ability Details */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Ability Details</h2>

              {loading && selectedAbility ? (
                <div className="flex items-center justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
              ) : selectedAbility ? (
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {selectedAbility.name} (ID: {selectedAbility.id})
                    </h3>
                  </div>

                  {/* Effect Entries */}
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">Effect Entries:</h4>
                    <div className="space-y-3">
                      {selectedAbility.effect_entries.map((entry, index) => (
                        <div key={index} className="p-3 bg-gray-50 rounded-md">
                          <div className="flex items-center mb-2">
                            <span className="inline-block px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded">
                              {entry.language.name.toUpperCase()}
                            </span>
                          </div>
                          <div className="space-y-2">
                            <div>
                              <span className="font-medium text-gray-700">Effect:</span>
                              <p className="text-gray-600 mt-1">{entry.effect}</p>
                            </div>
                            <div>
                              <span className="font-medium text-gray-700">Short Effect:</span>
                              <p className="text-gray-600 mt-1">{entry.short_effect}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pokemon with this ability */}
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-2">
                      Pokemon with this ability ({selectedAbility.pokemon.length}):
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {selectedAbility.pokemon.slice(0, 10).map((pokemon, index) => (
                        <div key={index} className="p-2 bg-gray-50 rounded text-sm">
                          <span className="font-medium">{pokemon.pokemon.name}</span>
                          {pokemon.is_hidden && (
                            <span className="ml-2 text-xs bg-yellow-100 text-yellow-800 px-1 rounded">
                              Hidden
                            </span>
                          )}
                        </div>
                      ))}
                      {selectedAbility.pokemon.length > 10 && (
                        <div className="p-2 bg-gray-100 rounded text-sm text-gray-500">
                          +{selectedAbility.pokemon.length - 10} more...
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <p>Select an ability to view its details</p>
                </div>
              )}
            </div>
          </div>

          {/* API Information */}
          <div className="mt-8 bg-blue-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">API Information</h3>
            <div className="space-y-2 text-sm text-blue-800">
              <p><strong>List Endpoint:</strong> https://pokeapi.co/api/v2/ability</p>
              <p><strong>Detail Endpoint:</strong> https://pokeapi.co/api/v2/ability/{'{ability_name}'}</p>
              <p><strong>Total Abilities:</strong> {abilities.length > 0 ? '367' : 'Loading...'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}