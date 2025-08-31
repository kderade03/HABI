import React, { useState, useEffect } from 'react';
import { Search, Download, Plus, Eye, FileText, Trash2, Mail, TrendingUp, TrendingDown, Brain, MapPin, Home, Calendar, BarChart3, PieChart, Zap } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

export default function EvaluationIA({
    setIsÉvaluationIAModalOpen,
    formatCurrency = (amount) => new Intl.NumberFormat('fr-FR').format(amount) + ' FCFA'
}) {
    const [searchTerm, setSearchTerm] = useState('');
    const [zoneFilter, setZoneFilter] = useState('all');
    const [typeFilter, setTypeFilter] = useState('all');
    const [dateFilter, setDateFilter] = useState('all');
    const [selectedEvaluation, setSelectedEvaluation] = useState(null);
    const [showGraphs, setShowGraphs] = useState(false);

    // Données d'exemple des évaluations IA
    const [evaluations, setEvaluations] = useState([
        {
            id: 1,
            property: "Villa Cocody 5p",
            location: "Cocody Angré",
            zone: "cocody",
            type: "villa",
            surface: 250,
            bedrooms: 5,
            bathrooms: 3,
            saleEstimateMin: 95000000,
            saleEstimateMax: 110000000,
            rentEstimate: 500000,
            evaluationDate: "2025-08-30",
            marketComparison: "+15%", // par rapport à la moyenne
            evolution: "hausse", // hausse/baisse/stable
            aiAdvice: "Propriété bien positionnée. Recommandation : moderniser la cuisine pour augmenter la valeur de 8-12%.",
            confidence: 92, // Niveau de confiance IA en %
            averageZonePrice: 85000000,
            roi: 5.8 // Return on Investment estimé
        },
        {
            id: 2,
            property: "Studio Yopougon",
            location: "Yopougon Sicogi",
            zone: "yopougon",
            type: "studio",
            surface: 45,
            bedrooms: 1,
            bathrooms: 1,
            saleEstimateMin: 8000000,
            saleEstimateMax: 10000000,
            rentEstimate: 100000,
            evaluationDate: "2025-08-25",
            marketComparison: "+5%",
            evolution: "stable",
            aiAdvice: "Studio bien placé près des transports. Suggestion : installer climatisation pour justifier +15k FCFA de loyer.",
            confidence: 88,
            averageZonePrice: 8500000,
            roi: 12.0
        },
        {
            id: 3,
            property: "Immeuble Plateau",
            location: "Plateau Centre",
            zone: "plateau",
            type: "immeuble",
            surface: 1200,
            bedrooms: 12,
            bathrooms: 8,
            saleEstimateMin: 650000000,
            saleEstimateMax: 700000000,
            rentEstimate: 3500000,
            evaluationDate: "2025-08-20",
            marketComparison: "-3%",
            evolution: "baisse",
            aiAdvice: "Marché commercial ralenti. Recommandation : diversifier vers résidentiel haut de gamme ou rénovation complète.",
            confidence: 85,
            averageZonePrice: 680000000,
            roi: 6.2
        },
        {
            id: 4,
            property: "Duplex Marcory",
            location: "Marcory Résidentiel",
            zone: "marcory",
            type: "duplex",
            surface: 180,
            bedrooms: 4,
            bathrooms: 3,
            saleEstimateMin: 45000000,
            saleEstimateMax: 55000000,
            rentEstimate: 280000,
            evaluationDate: "2025-08-18",
            marketComparison: "+8%",
            evolution: "hausse",
            aiAdvice: "Zone en développement rapide. Excellent potentiel d'investissement. Garder 2-3 ans pour maximiser plus-value.",
            confidence: 90,
            averageZonePrice: 47000000,
            roi: 6.7
        }
    ]);

    // Données pour les graphiques
    const priceByZone = [
        { zone: 'Cocody', moyenne: 85, evaluations: 12 },
        { zone: 'Plateau', moyenne: 680, evaluations: 8 },
        { zone: 'Marcory', moyenne: 47, evaluations: 15 },
        { zone: 'Yopougon', moyenne: 8.5, evaluations: 22 }
    ];

    const evolutionData = [
        { mois: 'Mai', moyenne: 45, tendance: 48 },
        { mois: 'Juin', moyenne: 47, tendance: 49 },
        { mois: 'Juillet', moyenne: 49, tendance: 51 },
        { mois: 'Août', moyenne: 51, tendance: 53 }
    ];

    // Filtrer les évaluations
    const filteredEvaluations = evaluations.filter(evaluation => {
        const matchesSearch =
            evaluation.property.toLowerCase().includes(searchTerm.toLowerCase()) ||
            evaluation.location.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesZone = zoneFilter === 'all' || evaluation.zone === zoneFilter;
        const matchesType = typeFilter === 'all' || evaluation.type === typeFilter;

        let matchesDate = true;
        if (dateFilter === 'this_month') {
            const evalDate = new Date(evaluation.evaluationDate);
            const now = new Date();
            matchesDate = evalDate.getMonth() === now.getMonth() && evalDate.getFullYear() === now.getFullYear();
        } else if (dateFilter === 'last_month') {
            const evalDate = new Date(evaluation.evaluationDate);
            const now = new Date();
            const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1);
            matchesDate = evalDate.getMonth() === lastMonth.getMonth() && evalDate.getFullYear() === lastMonth.getFullYear();
        }

        return matchesSearch && matchesZone && matchesType && matchesDate;
    });

    const getEvolutionConfig = (evolution) => {
        switch (evolution) {
            case 'hausse':
                return {
                    icon: TrendingUp,
                    className: 'text-green-600',
                    label: '📈 Hausse',
                    bgClass: 'bg-green-100 text-green-600'
                };
            case 'baisse':
                return {
                    icon: TrendingDown,
                    className: 'text-red-600',
                    label: '📉 Baisse',
                    bgClass: 'bg-red-100 text-red-600'
                };
            case 'stable':
                return {
                    icon: BarChart3,
                    className: 'text-blue-600',
                    label: '📊 Stable',
                    bgClass: 'bg-blue-100 text-blue-600'
                };
            default:
                return {
                    icon: BarChart3,
                    className: 'text-gray-600',
                    label: 'Inconnu',
                    bgClass: 'bg-gray-100 text-gray-600'
                };
        }
    };

    const getTypeConfig = (type) => {
        switch (type) {
            case 'villa':
                return { label: 'Villa', icon: '🏠', className: 'text-green-600' };
            case 'studio':
                return { label: 'Studio', icon: '🏢', className: 'text-blue-600' };
            case 'appartement':
                return { label: 'Appartement', icon: '🏘', className: 'text-purple-600' };
            case 'immeuble':
                return { label: 'Immeuble', icon: '🏬', className: 'text-red-600' };
            case 'duplex':
                return { label: 'Duplex', icon: '🏛', className: 'text-indigo-600' };
            default:
                return { label: 'Bien', icon: '🏠', className: 'text-gray-600' };
        }
    };

    const getConfidenceColor = (confidence) => {
        if (confidence >= 90) return 'text-green-600 bg-green-100';
        if (confidence >= 80) return 'text-blue-600 bg-blue-100';
        if (confidence >= 70) return 'text-yellow-600 bg-yellow-100';
        return 'text-red-600 bg-red-100';
    };

    const handleEvaluationAction = (action, evaluation) => {
        switch (action) {
            case 'view':
                setSelectedEvaluation(evaluation);
                break;
            case 'report':
                alert(`Génération du rapport PDF pour: ${evaluation.property}`);
                break;
            case 'email':
                alert(`Envoi par email du rapport: ${evaluation.property}`);
                break;
            case 'delete':
                if (window.confirm(`Êtes-vous sûr de vouloir supprimer l'évaluation "${evaluation.property}" ?`)) {
                    setEvaluations(evaluations.filter(e => e.id !== evaluation.id));
                }
                break;
            default:
                break;
        }
    };

    const exportData = () => {
        alert('Exportation des évaluations en cours...');
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('fr-FR');
    };

    const formatLargeNumber = (num) => {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        }
        if (num >= 1000) {
            return (num / 1000).toFixed(0) + 'k';
        }
        return num.toString();
    };

    // Calcul des statistiques
    const stats = {
        totalEvaluations: evaluations.length,
        averageConfidence: Math.round(evaluations.reduce((sum, e) => sum + e.confidence, 0) / evaluations.length),
        highROICount: evaluations.filter(e => e.roi > 8).length,
        risingMarkets: evaluations.filter(e => e.evolution === 'hausse').length
    };

    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setTimeout(() => setIsVisible(true), 100);
    }, []);


    return (
        // <div className="flex-1 flex p-4 gap-4 overflow-y-auto">
        <div className={`
    flex-1 flex p-4 gap-4 overflow-y-auto
    transform transition-all duration-700 ease-out
    ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
  `}>
            <div className="flex-1">
                {/* En-tête */}
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                            <Brain className="text-purple-600" size={28} />
                            Évaluations IA
                        </h1>
                        <p className="text-gray-600 text-sm mt-1">Intelligence artificielle pour l'évaluation immobilière</p>
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={() => setShowGraphs(!showGraphs)}
                            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 text-gray-700"
                        >
                            <BarChart3 size={18} />
                            {showGraphs ? 'Masquer' : 'Graphiques'}
                        </button>
                        <button
                            onClick={exportData}
                            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 text-gray-700"
                        >
                            <Download size={18} />
                            Exporter
                        </button>
                        <button
                            onClick={() => setIsÉvaluationIAModalOpen && setIsÉvaluationIAModalOpen(true)}
                            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg flex items-center gap-2"
                        >
                            <Zap size={20} />
                            Nouvelle Évaluation
                        </button>
                    </div>
                </div>

                {/* KPIs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    <div className="bg-white p-4 rounded-xl border border-gray-200 transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-white">
                                <Brain size={24} />
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-gray-900">{stats.totalEvaluations}</div>
                                <div className="text-sm text-gray-600">Évaluations IA</div>
                                <div className="text-xs text-purple-600 font-semibold">Total réalisées</div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-4 rounded-xl border border-gray-200 transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center text-white">
                                <BarChart3 size={24} />
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-gray-900">{stats.averageConfidence}%</div>
                                <div className="text-sm text-gray-600">Confiance moyenne</div>
                                <div className="text-xs text-blue-600 font-semibold">Précision IA</div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-4 rounded-xl border border-gray-200 transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-teal-500 rounded-lg flex items-center justify-center text-white">
                                <TrendingUp size={24} />
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-gray-900">{stats.highROICount}</div>
                                <div className="text-sm text-gray-600">ROI > 8%</div>
                                <div className="text-xs text-green-600 font-semibold">Investissements premium</div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-4 rounded-xl border border-gray-200 transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center text-white">
                                <TrendingUp size={24} />
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-gray-900">{stats.risingMarkets}</div>
                                <div className="text-sm text-gray-600">Marchés haussiers</div>
                                <div className="text-xs text-orange-600 font-semibold">Tendance positive</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Graphiques */}
                {showGraphs && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                        <div className="bg-white rounded-xl border border-gray-200 p-6">
                            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <BarChart3 className="text-purple-600" size={20} />
                                Prix moyens par zone (M FCFA)
                            </h3>
                            <ResponsiveContainer width="100%" height={300}>
                                <BarChart data={priceByZone}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="zone" />
                                    <YAxis />
                                    <Tooltip formatter={(value) => `${value} M FCFA`} />
                                    <Bar dataKey="moyenne" fill="#8b5cf6" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>

                        <div className="bg-white rounded-xl border border-gray-200 p-6">
                            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <TrendingUp className="text-green-600" size={20} />
                                Évolution des prix
                            </h3>
                            <ResponsiveContainer width="100%" height={300}>
                                <LineChart data={evolutionData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="mois" />
                                    <YAxis />
                                    <Tooltip formatter={(value) => `${value} M FCFA`} />
                                    <Line type="monotone" dataKey="moyenne" stroke="#10b981" strokeWidth={3} name="Réalisé" />
                                    <Line type="monotone" dataKey="tendance" stroke="#6366f1" strokeDasharray="5 5" name="Tendance" />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                )}

                {/* Filtres */}
                <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="text"
                                placeholder="Rechercher propriété, localisation..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                            />
                        </div>

                        <select
                            value={zoneFilter}
                            onChange={(e) => setZoneFilter(e.target.value)}
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                        >
                            <option value="all">Toutes les zones</option>
                            <option value="cocody">Cocody</option>
                            <option value="plateau">Plateau</option>
                            <option value="yopougon">Yopougon</option>
                            <option value="marcory">Marcory</option>
                        </select>

                        <select
                            value={typeFilter}
                            onChange={(e) => setTypeFilter(e.target.value)}
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                        >
                            <option value="all">Tous les types</option>
                            <option value="villa">Villa</option>
                            <option value="appartement">Appartement</option>
                            <option value="studio">Studio</option>
                            <option value="duplex">Duplex</option>
                            <option value="immeuble">Immeuble</option>
                        </select>

                        <select
                            value={dateFilter}
                            onChange={(e) => setDateFilter(e.target.value)}
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                        >
                            <option value="all">Toutes les dates</option>
                            <option value="this_month">Ce mois</option>
                            <option value="last_month">Mois dernier</option>
                        </select>
                    </div>
                </div>

                {/* Tableau des évaluations */}
                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gradient-to-r from-purple-50 to-pink-50 border-b border-gray-200">
                                <tr>
                                    <th className="text-left py-4 px-4 font-semibold text-gray-900">Propriété</th>
                                    <th className="text-left py-4 px-4 font-semibold text-gray-900">Localisation</th>
                                    <th className="text-left py-4 px-4 font-semibold text-gray-900">Estimation Vente</th>
                                    <th className="text-left py-4 px-4 font-semibold text-gray-900">Estimation Loyer</th>
                                    <th className="text-left py-4 px-4 font-semibold text-gray-900">Tendance</th>
                                    <th className="text-left py-4 px-4 font-semibold text-gray-900">Date</th>
                                    <th className="text-left py-4 px-4 font-semibold text-gray-900">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredEvaluations.map((evaluation) => {
                                    const evolutionConfig = getEvolutionConfig(evaluation.evolution);
                                    const typeConfig = getTypeConfig(evaluation.type);

                                    return (
                                        <tr key={evaluation.id} className="border-b border-gray-100 hover:bg-purple-50 transition-colors">
                                            <td className="py-4 px-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="text-2xl">{typeConfig.icon}</div>
                                                    <div>
                                                        <div className="font-semibold text-gray-900">{evaluation.property}</div>
                                                        <div className="text-sm text-gray-600">
                                                            {evaluation.surface}m² • {evaluation.bedrooms}ch • {evaluation.bathrooms}sdb
                                                        </div>
                                                        <div className={`text-xs px-2 py-1 rounded-full font-semibold inline-block mt-1 ${getConfidenceColor(evaluation.confidence)}`}>
                                                            🎯 {evaluation.confidence}% confiance
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="py-4 px-4">
                                                <div className="flex items-center gap-2 text-gray-600">
                                                    <MapPin size={16} />
                                                    <span className="font-medium">{evaluation.location}</span>
                                                </div>
                                                <div className="text-sm text-gray-500 mt-1">
                                                    {evaluation.marketComparison} vs marché
                                                </div>
                                            </td>

                                            <td className="py-4 px-4">
                                                <div className="font-bold text-green-600 text-lg">
                                                    {formatLargeNumber(evaluation.saleEstimateMin)} - {formatLargeNumber(evaluation.saleEstimateMax)}
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    Moy: {formatCurrency((evaluation.saleEstimateMin + evaluation.saleEstimateMax) / 2)}
                                                </div>
                                            </td>

                                            <td className="py-4 px-4">
                                                <div className="font-bold text-blue-600 text-lg">
                                                    {formatCurrency(evaluation.rentEstimate)}
                                                </div>
                                                <div className="text-sm text-gray-500">
                                                    ROI: {evaluation.roi}%
                                                </div>
                                            </td>

                                            <td className="py-4 px-4">
                                                <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold ${evolutionConfig.bgClass}`}>
                                                    <evolutionConfig.icon size={16} />
                                                    {evolutionConfig.label}
                                                </div>
                                            </td>

                                            <td className="py-4 px-4 text-gray-600">
                                                <div className="flex items-center gap-2">
                                                    <Calendar size={16} />
                                                    {formatDate(evaluation.evaluationDate)}
                                                </div>
                                            </td>

                                            <td className="py-4 px-4">
                                                <div className="flex items-center gap-1">
                                                    <button
                                                        onClick={() => handleEvaluationAction('view', evaluation)}
                                                        className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                                                        title="Voir détails"
                                                    >
                                                        <Eye size={16} />
                                                    </button>

                                                    <button
                                                        onClick={() => handleEvaluationAction('report', evaluation)}
                                                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                        title="Rapport PDF"
                                                    >
                                                        <FileText size={16} />
                                                    </button>

                                                    <button
                                                        onClick={() => handleEvaluationAction('email', evaluation)}
                                                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                                        title="Envoyer par email"
                                                    >
                                                        <Mail size={16} />
                                                    </button>

                                                    <button
                                                        onClick={() => handleEvaluationAction('delete', evaluation)}
                                                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                        title="Supprimer"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>

                {filteredEvaluations.length === 0 && (
                    <div className="text-center py-12">
                        <div className="text-4xl mb-4">🧠</div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Aucune évaluation trouvée</h3>
                        <p className="text-gray-600 mb-4">
                            {searchTerm || zoneFilter !== 'all' || typeFilter !== 'all'
                                ? 'Essayez de modifier vos filtres'
                                : 'Commencez par lancer votre première évaluation IA'
                            }
                        </p>
                        <button
                            onClick={() => setIsÉvaluationIAModalOpen && setIsÉvaluationIAModalOpen(true)}
                            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg"
                        >
                            Nouvelle Évaluation IA
                        </button>
                    </div>
                )}

                {/* Modal de détails d'évaluation */}
                {selectedEvaluation && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                        <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                            <div className="flex justify-between items-center p-6 border-b border-gray-200">
                                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                                    <Brain className="text-purple-600" size={24} />
                                    Évaluation IA - {selectedEvaluation.property}
                                </h3>
                                <button
                                    onClick={() => setSelectedEvaluation(null)}
                                    className="text-gray-500 hover:text-gray-700 text-xl"
                                >
                                    ✕
                                </button>
                            </div>

                            <div className="p-6 space-y-6">
                                {/* Informations générales */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="bg-purple-50 p-4 rounded-lg">
                                        <h4 className="font-semibold text-gray-900 mb-2">🏠 Informations du bien</h4>
                                        <div className="space-y-2 text-sm">
                                            <div><strong>Type:</strong> {getTypeConfig(selectedEvaluation.type).label}</div>
                                            <div><strong>Surface:</strong> {selectedEvaluation.surface}m²</div>
                                            <div><strong>Pièces:</strong> {selectedEvaluation.bedrooms} chambres, {selectedEvaluation.bathrooms} salles de bain</div>
                                            <div><strong>Localisation:</strong> {selectedEvaluation.location}</div>
                                        </div>
                                    </div>

                                    <div className="bg-green-50 p-4 rounded-lg">
                                        <h4 className="font-semibold text-gray-900 mb-2">💰 Estimations financières</h4>
                                        <div className="space-y-2 text-sm">
                                            <div><strong>Vente:</strong> {formatCurrency(selectedEvaluation.saleEstimateMin)} - {formatCurrency(selectedEvaluation.saleEstimateMax)}</div>
                                            <div><strong>Loyer:</strong> {formatCurrency(selectedEvaluation.rentEstimate)}/mois</div>
                                            <div><strong>ROI estimé:</strong> <span className="text-green-600 font-semibold">{selectedEvaluation.roi}%</span></div>
                                            <div><strong>Prix moyen zone:</strong> {formatCurrency(selectedEvaluation.averageZonePrice)}</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Analyse de marché */}
                                <div className="bg-blue-50 p-4 rounded-lg">
                                    <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                                        📊 Analyse de marché
                                    </h4>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                                        <div className="text-center">
                                            <div className="text-lg font-bold text-blue-600">{selectedEvaluation.marketComparison}</div>
                                            <div className="text-gray-600">vs marché local</div>
                                        </div>
                                        <div className="text-center">
                                            <div className={`text-lg font-bold flex items-center justify-center gap-1 ${getEvolutionConfig(selectedEvaluation.evolution).className}`}>
                                                {React.createElement(getEvolutionConfig(selectedEvaluation.evolution).icon, { size: 20 })}
                                                {selectedEvaluation.evolution}
                                            </div>
                                            <div className="text-gray-600">Tendance prévue</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-lg font-bold text-purple-600">{selectedEvaluation.confidence}%</div>
                                            <div className="text-gray-600">Confiance IA</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Conseils IA */}
                                <div className="bg-yellow-50 p-4 rounded-lg">
                                    <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                                        🧠 Conseils IA pour valoriser
                                    </h4>
                                    <p className="text-gray-700 text-sm leading-relaxed">
                                        {selectedEvaluation.aiAdvice}
                                    </p>
                                </div>

                                {/* Actions */}
                                <div className="flex gap-3 pt-4 border-t border-gray-200">
                                    <button
                                        onClick={() => handleEvaluationAction('report', selectedEvaluation)}
                                        className="flex-1 bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center gap-2"
                                    >
                                        <FileText size={18} />
                                        Générer rapport PDF
                                    </button>
                                    <button
                                        onClick={() => handleEvaluationAction('email', selectedEvaluation)}
                                        className="flex-1 bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
                                    >
                                        <Mail size={18} />
                                        Envoyer par email
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}