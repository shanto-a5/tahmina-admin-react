import { useState, useEffect } from 'react';
import { Plus, Loader2 } from 'lucide-react';
import api from '../utils/api';
import toast from 'react-hot-toast';
import CorridorList from '../components/opportunities/CorridorList';
import CorridorFormModal from '../components/opportunities/CorridorFormModal';
import OpeningList from '../components/opportunities/OpeningList';
import OpeningFormModal from '../components/opportunities/OpeningFormModal';

export default function OpportunitiesManager() {
  const [activeTab, setActiveTab] = useState('corridors');
  const [loading, setLoading] = useState(true);
  const [corridors, setCorridors] = useState([]);
  const [openings, setOpenings] = useState([]);
  const [saving, setSaving] = useState(false);
  const [editingCorridor, setEditingCorridor] = useState(null);
  const [editingOpening, setEditingOpening] = useState(null);
  const [showCorridorForm, setShowCorridorForm] = useState(false);
  const [showOpeningForm, setShowOpeningForm] = useState(false);

  const [corridorForm, setCorridorForm] = useState({
    country: '',
    region: 'Middle East',
    status: 'Active',
    sectors: [],
    description: '',
    processingTime: '',
    visaType: '',
    order: 0,
    isActive: true,
    flagPreview: '',
    flagFile: null,
  });

  const [openingForm, setOpeningForm] = useState({
    jobTitle: '',
    country: '',
    region: 'Middle East',
    sector: '',
    salaryRange: '',
    vacancies: 1,
    contractDuration: '',
    requirements: [],
    benefits: [],
    urgencyBadge: '',
    status: 'Active',
    order: 0,
    isActive: true,
    coverImage: '',
    galleryImages: [],
    content: '',
    summary: '',
  });

  useEffect(() => {
    if (activeTab === 'corridors') {
      fetchCorridors();
    } else {
      fetchOpenings();
    }
  }, [activeTab]);

  const fetchCorridors = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/corridors');
      setCorridors(res.data.data || []);
    } catch (error) {
      toast.error('Failed to fetch corridors');
    } finally {
      setLoading(false);
    }
  };

  const fetchOpenings = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/openings');
      setOpenings(res.data.data || []);
    } catch (error) {
      toast.error('Failed to fetch openings');
    } finally {
      setLoading(false);
    }
  };

  const handleCorridorSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const formData = new FormData();
      Object.keys(corridorForm).forEach((key) => {
        if (
          key !== 'flag' &&
          key !== 'flagPreview' &&
          key !== 'flagFile' &&
          corridorForm[key] !== undefined &&
          corridorForm[key] !== null
        ) {
          formData.append(
            key,
            Array.isArray(corridorForm[key])
              ? JSON.stringify(corridorForm[key])
              : corridorForm[key]
          );
        }
      });
      if (corridorForm.flagFile) {
        formData.append('flag', corridorForm.flagFile);
      }

      if (editingCorridor) {
        await api.put(
          `/admin/corridors/${editingCorridor._id}`,
          formData,
          {
            headers: {
              'Content-Type': 'multipart/form-data',
            },
          }
        );
        toast.success('Corridor updated successfully');
      } else {
        await api.post('/admin/corridors', formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });
        toast.success('Corridor created successfully');
      }

      await fetchCorridors();
      setShowCorridorForm(false);
      setEditingCorridor(null);
      setCorridorForm({
        country: '',
        region: 'Middle East',
        status: 'Active',
        sectors: [],
        description: '',
        processingTime: '',
        visaType: '',
        order: 0,
        isActive: true,
        flagPreview: '',
        flagFile: null,
      });
    } catch (error) {
      console.error('Failed to save corridor:', error);
      toast.error(
        error.response?.data?.message ||
          error.message ||
          'Failed to save corridor'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleOpeningSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const formData = new FormData();
      Object.keys(openingForm).forEach((key) => {
        if (
          openingForm[key] !== undefined &&
          openingForm[key] !== null
        ) {
          formData.append(
            key,
            Array.isArray(openingForm[key])
              ? JSON.stringify(openingForm[key])
              : openingForm[key]
          );
        }
      });

      if (editingOpening) {
        await api.put(`/admin/openings/${editingOpening._id}`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });
        toast.success('Opening updated successfully');
      } else {
        await api.post('/admin/openings', formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });
        toast.success('Opening created successfully');
      }

      await fetchOpenings();
      setShowOpeningForm(false);
      setEditingOpening(null);
      setOpeningForm({
        jobTitle: '',
        country: '',
        region: 'Middle East',
        sector: '',
        salaryRange: '',
        vacancies: 1,
        contractDuration: '',
        requirements: [],
        benefits: [],
        urgencyBadge: '',
        status: 'Active',
        order: 0,
        isActive: true,
        coverImage: '',
        galleryImages: [],
        content: '',
        summary: '',
      });
    } catch (error) {
      console.error('Failed to save opening:', error);
      toast.error(
        error.response?.data?.message ||
          error.message ||
          'Failed to save opening'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteCorridor = async (c) => {
    if (window.confirm(`Delete "${c.country}"?`)) {
      try {
        await api.delete(`/admin/corridors/${c._id}`);
        toast.success('Corridor deleted');
        fetchCorridors();
      } catch (e) {
        toast.error('Failed to delete corridor');
      }
    }
  };

  const handleDeleteOpening = async (o) => {
    if (window.confirm(`Delete "${o.jobTitle}"?`)) {
      try {
        await api.delete(`/admin/openings/${o._id}`);
        toast.success('Opening deleted');
        fetchOpenings();
      } catch (e) {
        toast.error('Failed to delete opening');
      }
    }
  };

  const openEditCorridor = (c) => {
    setEditingCorridor(c);
    setCorridorForm({
      country: c.country,
      region: c.region,
      status: c.status,
      sectors: c.sectors || [],
      description: c.description || '',
      processingTime: c.processingTime || '',
      visaType: c.visaType || '',
      order: c.order || 0,
      isActive: c.isActive !== undefined ? c.isActive : true,
      flagPreview: c.flagUrl || '',
      flagFile: null,
    });
    setShowCorridorForm(true);
  };

  const openEditOpening = (o) => {
    setEditingOpening(o);
    setOpeningForm({
      jobTitle: o.jobTitle,
      country: o.country,
      region: o.region,
      sector: o.sector,
      salaryRange: o.salaryRange,
      vacancies: o.vacancies || 1,
      contractDuration: o.contractDuration || '',
      requirements: o.requirements || [],
      benefits: o.benefits || [],
      urgencyBadge: o.urgencyBadge || '',
      status: o.status,
      order: o.order || 0,
      isActive: o.isActive !== undefined ? o.isActive : true,
      coverImage: o.coverImage || '',
      galleryImages: o.galleryImages || [],
      content: o.content || '',
      summary: o.summary || '',
    });
    setShowOpeningForm(true);
  };

  const closeCorridorForm = () => {
    setShowCorridorForm(false);
    setEditingCorridor(null);
    setCorridorForm({
      country: '',
      region: 'Middle East',
      status: 'Active',
      sectors: [],
      description: '',
      processingTime: '',
      visaType: '',
      order: 0,
      isActive: true,
      flagPreview: '',
      flagFile: null,
    });
  };

  const closeOpeningForm = () => {
    setShowOpeningForm(false);
    setEditingOpening(null);
    setOpeningForm({
      jobTitle: '',
      country: '',
      region: 'Middle East',
      sector: '',
      salaryRange: '',
      vacancies: 1,
      contractDuration: '',
      requirements: [],
      benefits: [],
      urgencyBadge: '',
      status: 'Active',
      order: 0,
      isActive: true,
      coverImage: '',
      galleryImages: [],
      content: '',
      summary: '',
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="w-8 h-8 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-heading font-bold text-[#e5e1e4] mb-2">
            Global Opportunities
          </h1>
          <p className="text-sm text-[#a1a1aa]">
            Manage destination corridors and sample job openings
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => {
              setActiveTab('corridors');
              setShowCorridorForm(true);
            }}
            className={`px-4 py-2 rounded-xl font-medium transition-colors ${activeTab === 'corridors' ? 'bg-amber-500 text-black' : 'bg-[#27272A]/30 text-[#a1a1aa] hover:bg-[#27272A] hover:text-[#e5e1e4]'}`}
          >
            Corridors
          </button>
          <button
            onClick={() => {
              setActiveTab('openings');
              setShowOpeningForm(true);
            }}
            className={`px-4 py-2 rounded-xl font-medium transition-colors ${activeTab === 'openings' ? 'bg-amber-500 text-black' : 'bg-[#27272A]/30 text-[#a1a1aa] hover:bg-[#27272A] hover:text-[#e5e1e4]'}`}
          >
            Sample Openings
          </button>
        </div>
      </div>

      {activeTab === 'corridors' && (
        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-[#e5e1e4] mb-4">
              Destination Corridors ({corridors.length})
            </h3>
            <CorridorList
              corridors={corridors}
              onEdit={openEditCorridor}
              onDelete={handleDeleteCorridor}
            />
          </div>

          <CorridorFormModal
            show={showCorridorForm}
            editingCorridor={editingCorridor}
            corridorForm={corridorForm}
            setCorridorForm={setCorridorForm}
            saving={saving}
            onSubmit={handleCorridorSubmit}
            onClose={closeCorridorForm}
          />
        </div>
      )}

      {activeTab === 'openings' && (
        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-[#e5e1e4] mb-4">
              Sample Openings ({openings.length})
            </h3>
            <OpeningList
              openings={openings}
              onEdit={openEditOpening}
              onDelete={handleDeleteOpening}
            />
          </div>

          <OpeningFormModal
            show={showOpeningForm}
            editingOpening={editingOpening}
            openingForm={openingForm}
            setOpeningForm={setOpeningForm}
            saving={saving}
            onSubmit={handleOpeningSubmit}
            onClose={closeOpeningForm}
          />
        </div>
      )}
    </div>
  );
}