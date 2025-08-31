import React, { useState, useEffect } from 'react';
import { Search, Download, Plus, Eye, Edit3, Trash2, Mail, Phone, MapPin, User, Wrench, AlertCircle, CheckCircle, Clock, FileText, Bell } from 'lucide-react';

export default function Prestataires({
    setIsPrestatairesModalOpen,
    formatCurrency = (amount) => new Intl.NumberFormat('fr-FR').format(amount) + ' FCFA'
}) {
    const [searchTerm, setSearchTerm] = useState('');
    const [zoneFilter, setZoneFilter] = useState('all');
    const [serviceFilter, setServiceFilter] = useState('all');
    const [statutFilter, setStatutFilter] = useState('all');
    const [selectedPrestataire, setSelectedPrestataire] = useState(null);

    // Données d'exemple des prestataires
    const [prestataires, setPrestataires] = useState([
        {
            id: 1,
            nom: "ABC Electricité",
            type: "Entreprise",
            service: "Électricité",
            contact: "07 89 45 12",
            email: "contact@abc-elec.ci",
            localisation: "Cocody",
            zone: "cocody",
            statut: "actif",
            dateInscription: "2025-01-15",
            tarif: 25000,
            description: "Spécialiste en installations électriques résidentielles et commerciales",
            certifications: ["Certification électricien", "Assurance professionnelle"],
            evaluations: 4.5,
            nbInterventions: 23,
            derniereIntervention: "2025-08-28"
        },
        {
            id: 2,
            nom: "Clean & Go",
            type: "Entreprise",
            service: "Nettoyage",
            contact: "01 25 36 48",
            email: "info@cleango.ci",
            localisation: "Yopougon",
            zone: "yopougon",
            statut: "inactif",
            dateInscription: "2024-11-20",
            tarif: 15000,
            description: "Service de nettoyage pour bureaux et résidences",
            certifications: ["Certification nettoyage", "Formation hygiène"],
            evaluations: 3.8,
            nbInterventions: 12,
            derniereIntervention: "2025-07-15"
        },
        {
            id: 3,
            nom: "Jardin Plus",
            type: "Indépendant",
            service: "Jardinage",
            contact: "05 36 78 45",
            email: "jardinplus@gmail.com",
            localisation: "Plateau",
            zone: "plateau",
            statut: "en_attente",
            dateInscription: "2025-08-20",
            tarif: 18000,
            description: "Entretien d'espaces verts et aménagement paysager",
            certifications: ["Formation jardinage"],
            evaluations: 4.2,
            nbInterventions: 8,
            derniereIntervention: "2025-08-25"
        },
        {
            id: 4,
            nom: "Sécu Pro",
            type: "Entreprise",
            service: "Sécurité",
            contact: "07 45 89 23",
            email: "contact@secupro.ci",
            localisation: "Marcory",
            zone: "marcory",
            statut: "actif",
            dateInscription: "2024-12-10",
            tarif: 35000,
            description: "Services de sécurité et surveillance",
            certifications: ["Licence sécurité", "Formation premiers secours"],
            evaluations: 4.7,
            nbInterventions: 31,
            derniereIntervention: "2025-08-30"
        },
        {
            id: 5,
            nom: "Plomberie Express",
            type: "Indépendant",
            service: "Plomberie",
            contact: "01 78 45 36",
            email: "plombexpress@yahoo.fr",
            localisation: "Cocody",
            zone: "cocody",
            statut: "actif",
            dateInscription: "2025-02-01",
            tarif: 20000,
            description: "Dépannage et installation plomberie",
            certifications: ["Certification plombier"],
            evaluations: 4.1,
            nbInterventions: 19,
            derniereIntervention: "2025-08-29"
        }
    ]);

    // Filtrer les prestataires
    const filteredPrestataires = prestataires.filter(prestataire => {
        const matchesSearch =
            prestataire.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
            prestataire.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
            prestataire.localisation.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesZone = zoneFilter === 'all' || prestataire.zone === zoneFilter;
        const matchesService = serviceFilter === 'all' || prestataire.service.toLowerCase().includes(serviceFilter.toLowerCase());
        const matchesStatut = statutFilter === 'all' || prestataire.statut === statutFilter;

        return matchesSearch && matchesZone && matchesService && matchesStatut;
    });

    const getStatutConfig = (statut) => {
        switch (statut) {
            case 'actif':
                return {
                    icon: CheckCircle,
                    label: 'Actif',
                    className: 'text-green-600',
                    bgClass: 'bg-green-100 text-green-600',
                    badge: '✅'
                };
            case 'inactif':
                return {
                    icon: AlertCircle,
                    label: 'Inactif',
                    className: 'text-red-600',
                    bgClass: 'bg-red-100 text-red-600',
                    badge: '❌'
                };
            case 'en_attente':
                return {
                    icon: Clock,
                    label: 'En attente',
                    className: 'text-yellow-600',
                    bgClass: 'bg-yellow-100 text-yellow-600',
                    badge: '🟡'
                };
            default:
                return {
                    icon: AlertCircle,
                    label: 'Inconnu',
                    className: 'text-gray-600',
                    bgClass: 'bg-gray-100 text-gray-600',
                    badge: '⚪'
                };
        }
    };

    const getServiceConfig = (service) => {
        switch (service.toLowerCase()) {
            case 'électricité':
                return { icon: '⚡', className: 'text-yellow-600' };
            case 'plomberie':
                return { icon: '🔧', className: 'text-blue-600' };
            case 'nettoyage':
                return { icon: '🧹', className: 'text-purple-600' };
            case 'jardinage':
                return { icon: '🌿', className: 'text-green-600' };
            case 'sécurité':
                return { icon: '🛡️', className: 'text-red-600' };
            case 'peinture':
                return { icon: '🎨', className: 'text-orange-600' };
            default:
                return { icon: '🛠️', className: 'text-gray-600' };
        }
    };

    const handlePrestataireAction = (action, prestataire) => {
        switch (action) {
            case 'view':
                setSelectedPrestataire(prestataire);
                break;
            case 'edit':
                alert(`Modification de ${prestataire.nom}`);
                break;
            case 'delete':
                if (window.confirm(`Êtes-vous sûr de vouloir supprimer "${prestataire.nom}" ?`)) {
                    setPrestataires(prestataires.filter(p => p.id !== prestataire.id));
                }
                break;
            case 'activate':
                setPrestataires(prestataires.map(p =>
                    p.id === prestataire.id ? { ...p, statut: 'actif' } : p
                ));
                break;
            case 'deactivate':
                setPrestataires(prestataires.map(p =>
                    p.id === prestataire.id ? { ...p, statut: 'inactif' } : p
                ));
                break;
            default:
                break;
        }
    };

    const exportData = () => {
        alert('Exportation des prestataires en cours...');
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('fr-FR');
    };

    // Calcul des statistiques
    const stats = {
        totalPrestataires: prestataires.length,
        actifs: prestataires.filter(p => p.statut === 'actif').length,
        inactifs: prestataires.filter(p => p.statut === 'inactif').length,
        enAttente: prestataires.filter(p => p.statut === 'en_attente').length
    };
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setTimeout(() => setIsVisible(true), 100);
    }, []);
    return (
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
                            <Wrench className="text-blue-600" size={28} />
                            Gestion des Prestataires
                        </h1>
                        <p className="text-gray-600 text-sm mt-1">Gérez vos partenaires de services immobiliers</p>
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={exportData}
                            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 text-gray-700"
                        >
                            <Download size={18} />
                            Exporter liste
                        </button>
                        <button
                            onClick={() => setIsPrestatairesModalOpen && setIsPrestatairesModalOpen(true)}
                            className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg flex items-center gap-2"
                        >
                            <Plus size={20} />
                            Ajouter un prestataire
                        </button>
                    </div>
                </div>

                {/* KPIs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    <div className="bg-white p-4 rounded-xl border border-gray-200 transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center text-white">
                                <User size={24} />
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-gray-900">{stats.totalPrestataires}</div>
                                <div className="text-sm text-gray-600">Total prestataires</div>
                                <div className="text-xs text-blue-600 font-semibold">Partenaires</div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-4 rounded-xl border border-gray-200 transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-teal-500 rounded-lg flex items-center justify-center text-white">
                                <CheckCircle size={24} />
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-gray-900">{stats.actifs}</div>
                                <div className="text-sm text-gray-600">Actifs</div>
                                <div className="text-xs text-green-600 font-semibold">Opérationnels</div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-4 rounded-xl border border-gray-200 transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center text-white">
                                <Clock size={24} />
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-gray-900">{stats.enAttente}</div>
                                <div className="text-sm text-gray-600">En attente</div>
                                <div className="text-xs text-yellow-600 font-semibold">Validation</div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-4 rounded-xl border border-gray-200 transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-500 rounded-lg flex items-center justify-center text-white">
                                <AlertCircle size={24} />
                            </div>
                            <div>
                                <div className="text-2xl font-bold text-gray-900">{stats.inactifs}</div>
                                <div className="text-sm text-gray-600">Inactifs</div>
                                <div className="text-xs text-red-600 font-semibold">Hors service</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Filtres */}
                <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="text"
                                placeholder="Rechercher prestataire, service..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                            />
                        </div>

                        <select
                            value={zoneFilter}
                            onChange={(e) => setZoneFilter(e.target.value)}
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                        >
                            <option value="all">Toutes les zones</option>
                            <option value="cocody">Cocody</option>
                            <option value="plateau">Plateau</option>
                            <option value="yopougon">Yopougon</option>
                            <option value="marcory">Marcory</option>
                        </select>

                        <select
                            value={serviceFilter}
                            onChange={(e) => setServiceFilter(e.target.value)}
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                        >
                            <option value="all">Tous les services</option>
                            <option value="électricité">Électricité</option>
                            <option value="plomberie">Plomberie</option>
                            <option value="nettoyage">Nettoyage</option>
                            <option value="jardinage">Jardinage</option>
                            <option value="sécurité">Sécurité</option>
                        </select>

                        <select
                            value={statutFilter}
                            onChange={(e) => setStatutFilter(e.target.value)}
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                        >
                            <option value="all">Tous les statuts</option>
                            <option value="actif">Actif</option>
                            <option value="inactif">Inactif</option>
                            <option value="en_attente">En attente</option>
                        </select>
                    </div>
                </div>

                {/* Tableau des prestataires */}
                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gradient-to-r from-blue-50 to-cyan-50 border-b border-gray-200">
                                <tr>
                                    <th className="text-left py-4 px-4 font-semibold text-gray-900">Prestataire</th>
                                    <th className="text-left py-4 px-4 font-semibold text-gray-900">Service</th>
                                    <th className="text-left py-4 px-4 font-semibold text-gray-900">Contact</th>
                                    <th className="text-left py-4 px-4 font-semibold text-gray-900">Localisation</th>
                                    <th className="text-left py-4 px-4 font-semibold text-gray-900">Statut</th>
                                    <th className="text-left py-4 px-4 font-semibold text-gray-900">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredPrestataires.map((prestataire) => {
                                    const statutConfig = getStatutConfig(prestataire.statut);
                                    const serviceConfig = getServiceConfig(prestataire.service);

                                    return (
                                        <tr key={prestataire.id} className="border-b border-gray-100 hover:bg-blue-50 transition-colors">
                                            <td className="py-4 px-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-lg flex items-center justify-center">
                                                        <User className="text-blue-600" size={20} />
                                                    </div>
                                                    <div>
                                                        <div className="font-semibold text-gray-900">{prestataire.nom}</div>
                                                        <div className="text-sm text-gray-600">{prestataire.type}</div>
                                                        <div className="flex items-center gap-1 mt-1">
                                                            <span className="text-yellow-500">⭐</span>
                                                            <span className="text-xs text-gray-500">{prestataire.evaluations}/5 ({prestataire.nbInterventions} missions)</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="py-4 px-4">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-lg">{serviceConfig.icon}</span>
                                                    <span className={`font-medium ${serviceConfig.className}`}>{prestataire.service}</span>
                                                </div>
                                                <div className="text-sm text-gray-500 mt-1">
                                                    Tarif: {formatCurrency(prestataire.tarif)}/jour
                                                </div>
                                            </td>

                                            <td className="py-4 px-4">
                                                <div className="space-y-1">
                                                    <div className="flex items-center gap-2 text-sm">
                                                        <Phone size={14} />
                                                        <span>{prestataire.contact}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2 text-sm text-gray-500">
                                                        <Mail size={14} />
                                                        <span>{prestataire.email}</span>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="py-4 px-4">
                                                <div className="flex items-center gap-2 text-gray-600">
                                                    <MapPin size={16} />
                                                    <span className="font-medium">{prestataire.localisation}</span>
                                                </div>
                                                <div className="text-sm text-gray-500 mt-1">
                                                    Dernière mission: {formatDate(prestataire.derniereIntervention)}
                                                </div>
                                            </td>

                                            <td className="py-4 px-4">
                                                <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold ${statutConfig.bgClass}`}>
                                                    <span>{statutConfig.badge}</span>
                                                    {statutConfig.label}
                                                </div>
                                            </td>

                                            <td className="py-4 px-4">
                                                <div className="flex items-center gap-1">
                                                    <button
                                                        onClick={() => handlePrestataireAction('view', prestataire)}
                                                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                        title="Voir détails"
                                                    >
                                                        <Eye size={16} />
                                                    </button>

                                                    <button
                                                        onClick={() => handlePrestataireAction('edit', prestataire)}
                                                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                                                        title="Modifier"
                                                    >
                                                        <Edit3 size={16} />
                                                    </button>

                                                    <button
                                                        onClick={() => handlePrestataireAction('delete', prestataire)}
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

                {filteredPrestataires.length === 0 && (
                    <div className="text-center py-12">
                        <div className="text-4xl mb-4">🛠️</div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Aucun prestataire trouvé</h3>
                        <p className="text-gray-600 mb-4">
                            {searchTerm || zoneFilter !== 'all' || serviceFilter !== 'all'
                                ? 'Essayez de modifier vos filtres'
                                : 'Commencez par ajouter votre premier prestataire'
                            }
                        </p>
                        <button
                            onClick={() => setIsPrestatairesModalOpen && setIsPrestatairesModalOpen(true)}
                            className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-lg"
                        >
                            Ajouter un prestataire
                        </button>
                    </div>
                )}

                {/* Modal de détails du prestataire */}
                {selectedPrestataire && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                        <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                            <div className="flex justify-between items-center p-6 border-b border-gray-200">
                                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                                    <Wrench className="text-blue-600" size={24} />
                                    Détails - {selectedPrestataire.nom}
                                </h3>
                                <button
                                    onClick={() => setSelectedPrestataire(null)}
                                    className="text-gray-500 hover:text-gray-700 text-xl"
                                >
                                    ✕
                                </button>
                            </div>

                            <div className="p-6 space-y-6">
                                {/* Informations générales */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="bg-blue-50 p-4 rounded-lg">
                                        <h4 className="font-semibold text-gray-900 mb-2">👤 Informations générales</h4>
                                        <div className="space-y-2 text-sm">
                                            <div><strong>Nom:</strong> {selectedPrestataire.nom}</div>
                                            <div><strong>Type:</strong> {selectedPrestataire.type}</div>
                                            <div><strong>Service:</strong> {selectedPrestataire.service}</div>
                                            <div><strong>Date d'inscription:</strong> {formatDate(selectedPrestataire.dateInscription)}</div>
                                        </div>
                                    </div>

                                    <div className="bg-green-50 p-4 rounded-lg">
                                        <h4 className="font-semibold text-gray-900 mb-2">📞 Contact & Localisation</h4>
                                        <div className="space-y-2 text-sm">
                                            <div><strong>Téléphone:</strong> {selectedPrestataire.contact}</div>
                                            <div><strong>Email:</strong> {selectedPrestataire.email}</div>
                                            <div><strong>Zone:</strong> {selectedPrestataire.localisation}</div>
                                            <div><strong>Tarif journalier:</strong> {formatCurrency(selectedPrestataire.tarif)}</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Performance */}
                                <div className="bg-yellow-50 p-4 rounded-lg">
                                    <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                                        📊 Performance & Évaluations
                                    </h4>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                                        <div className="text-center">
                                            <div className="text-lg font-bold text-yellow-600">⭐ {selectedPrestataire.evaluations}/5</div>
                                            <div className="text-gray-600">Note moyenne</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-lg font-bold text-blue-600">{selectedPrestataire.nbInterventions}</div>
                                            <div className="text-gray-600">Interventions</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-lg font-bold text-green-600">{formatDate(selectedPrestataire.derniereIntervention)}</div>
                                            <div className="text-gray-600">Dernière mission</div>
                                        </div>
                                    </div>
                                </div>

                                {/* Description */}
                                <div className="bg-purple-50 p-4 rounded-lg">
                                    <h4 className="font-semibold text-gray-900 mb-2">📝 Description</h4>
                                    <p className="text-gray-700 text-sm leading-relaxed">
                                        {selectedPrestataire.description}
                                    </p>
                                </div>

                                {/* Certifications */}
                                <div className="bg-indigo-50 p-4 rounded-lg">
                                    <h4 className="font-semibold text-gray-900 mb-2">🎓 Certifications</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedPrestataire.certifications.map((cert, index) => (
                                            <span key={index} className="px-3 py-1 bg-indigo-200 text-indigo-800 rounded-full text-xs font-medium">
                                                {cert}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="flex gap-3 pt-4 border-t border-gray-200">
                                    <button
                                        onClick={() => handlePrestataireAction('edit', selectedPrestataire)}
                                        className="flex-1 bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
                                    >
                                        <Edit3 size={18} />
                                        Modifier
                                    </button>

                                    {selectedPrestataire.statut === 'actif' ? (
                                        <button
                                            onClick={() => handlePrestataireAction('deactivate', selectedPrestataire)}
                                            className="flex-1 bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
                                        >
                                            <AlertCircle size={18} />
                                            Désactiver
                                        </button>
                                    ) : (
                                        <button
                                            onClick={() => handlePrestataireAction('activate', selectedPrestataire)}
                                            className="flex-1 bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
                                        >
                                            <CheckCircle size={18} />
                                            Activer
                                        </button>
                                    )}

                                    <button
                                        onClick={() => window.open(`tel:${selectedPrestataire.contact}`)}
                                        className="flex-1 bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center gap-2"
                                    >
                                        <Phone size={18} />
                                        Appeler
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