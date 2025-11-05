import React, { useEffect } from "react";
import DashboardLayout from "../components/DashboardLayout";
import { dashboardStyles as styles } from "../assets/dummystyle";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { LucideFilePlus, LucideTrash2 } from "lucide-react";
import axiosInstance from "../utils/axiosInstance";
import { API_PATHS } from "../utils/apiPaths";
import { ResumeSummaryCard } from "../components/Card";
import toast from 'react-hot-toast';
import moment from "moment";
import Modal from "../components/Modal";
import CreateResumeForm from "../components/CreateResumeForm";

const Dashboard = () => {
  const navigate = useNavigate();
  const [openCreateModal, setOpenCreateModal] = useState(false);
  const [allResume, setAllResumes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [resumeToDelete, setResumeToDelete] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Calculate completion percentage for a resume
  const calculateCompletion = (resume) => {
    let completedFields = 0;
    let totalFields = 0;

    // Profile Info
    totalFields += 3;
    if (resume.profileInfo?.fullName) completedFields++;
    if (resume.profileInfo?.designation) completedFields++;
    if (resume.profileInfo?.summary) completedFields++;

    // Contact Info
    totalFields += 2;
    if (resume.contactInfo?.email) completedFields++;
    if (resume.contactInfo?.phone) completedFields++;

    // Work Experience
    resume.workExperience?.forEach((exp) => {
      totalFields += 5;
      if (exp.company) completedFields++;
      if (exp.role) completedFields++;
      if (exp.startDate) completedFields++;
      if (exp.endDate) completedFields++;
      if (exp.description) completedFields++;
    });

    // Education
    resume.education?.forEach((edu) => {
      totalFields += 4;
      if (edu.degree) completedFields++;
      if (edu.institution) completedFields++;
      if (edu.startDate) completedFields++;
      if (edu.endDate) completedFields++;
    });

    // Skills
    resume.skills?.forEach((skill) => {
      totalFields += 2;
      if (skill.name) completedFields++;
      if (skill.progress > 0) completedFields++;
    });

    // Projects
    resume.projects?.forEach((project) => {
      totalFields += 4;
      if (project.title) completedFields++;
      if (project.description) completedFields++;
      if (project.github) completedFields++;
      if (project.liveDemo) completedFields++;
    });

    // Certifications
    resume.certifications?.forEach((cert) => {
      totalFields += 3;
      if (cert.title) completedFields++;
      if (cert.issuer) completedFields++;
      if (cert.year) completedFields++;
    });

    // Languages
    resume.languages?.forEach((lang) => {
      totalFields += 2;
      if (lang.name) completedFields++;
      if (lang.progress > 0) completedFields++;
    });

    // Interests
    totalFields += resume.interests?.length || 0;
    completedFields +=
      resume.interests?.filter((i) => i?.trim() !== "")?.length || 0;

    return Math.round((completedFields / totalFields) * 100);
  };
  // I will show if completed or filled it will do ++

  const fetchAllResumes = async () => {
    try {
      const response = await axiosInstance.get(API_PATHS.RESUME.GET_ALL);
      // Add completion percentage to each resumes
      console.log(response.data);
      const resumeWithCompletion = response.data.map((resume) => ({
        ...resume,
        completion: calculateCompletion(resume),
      }));

      setAllResumes(resumeWithCompletion);
    } catch (error) {
      console.error("Error fetching resumes:", error);
    }
  };
  useEffect(() => {
    fetchAllResumes();
  }, []);

  const handleDeleteResume = async () => {
    if (!resumeToDelete) return;

    try {
        await axiosInstance.delete(API_PATHS.RESUME.DELETE(resumeToDelete))
        toast.success('CV supprime avec succes')
        fetchAllResumes()
        
    } catch (error) {
        console.error('Error deleting resume:', error)
        toast.error('failed to delete resume')
        
    }
    finally {
        setResumeToDelete(null);
        setShowDeleteConfirm(false);
    }
  }

  const handleDeleteClick = (id) => {
    setResumeToDelete(id);
    setShowDeleteConfirm(true);
  }

  return (
    <DashboardLayout>
      <div className={styles.container}>
        <div className={styles.headerWrapper}>
          <div>
            <h1 className={styles.headerTitle}>Mes CVs</h1>
            <p className={styles.headerSubtitle}>
              {allResume.length > 0
                ? `Vous avez ${allResume.length} CV${
                    allResume.length !== 1 ? "s" : ""
                  }`
                : "Generez votre Cv Professionnel"}
            </p>
          </div>

          <div className="flex gap-4">
            <button
              className={styles.createButton}
              onClick={() => setOpenCreateModal(true)}
            >
              <div className={styles.createButtonOverlay}></div>
              <span className={styles.createButtonContent}>
                creez maintenant
                <LucideFilePlus
                  className="group-hover:translate-x-1 transition-transform"
                  size={20}
                />
              </span>
            </button>
          </div>
        </div>
        {loading && (
          <div className={styles.spinnerWrapper}>
            <div className={styles.spinner}></div>
          </div>
        )}

        {!loading && allResume.length === 0 && (
          <div className={styles.emptyStateWrapper}>
            <div className={styles.emptyIconWrapper}>
              <LucideFilePlus size={32} className="text-violet-600" />
            </div>

            <h3 className={styles.emptyTitle}>Pas de Cv disponible</h3>
            <p className={styles.emptyText}>
              Vous n'avez pas encore creer un CV. Generez un Cv professionnel en
              quelques minutes
            </p>
            <button
              className={styles.createButton}
              onClick={() => setOpenCreateModal(true)}
            >
              <div className={styles.createButtonOverlay}></div>
              <span className={styles.createButtonContent}>
                Creez Votre Premier Cv
                <LucideFilePlus
                  className="group-hover:translate-x-1 transition-transform"
                  size={20}
                />
              </span>
            </button>
          </div>
        )}
        {/* Grid view */}
        {!loading && allResume.length > 0 && (
            <div className={styles.grid}>
                <div className={styles.newResumeCard} onClick={() => setOpenCreateModal(true)}>
                    <div className={styles.newResumeIcon}>
                        <LucideFilePlus size={32} className="text-white"/>
                    </div>
                    <h3 className={styles.newResumeTitle}>Creez Un Nouveau Cv</h3>
                    <p className={styles.newResumeText}>Generez votre Cv</p>
                </div>
                {allResume.map((resume) => (
                    <ResumeSummaryCard key={resume._id} imgUrl={resume.thumbnailLink}
                    title={resume.title} createdAt={resume.createdAt} updatedAt={resume.updatedAt}
                    onSelect={() => navigate(`/resume/${resume._id}`)} 
                    onDelete={() => handleDeleteClick(resume._id)}
                    completion={resume.completion || 0}
                    isPremium={resume.isPremium}
                    isNew={moment().diff(moment(resume.createdAt), 'days') < 7}
                    />

                ))}
            </div>
        )}
      </div>
      {/* create Modal */}
      <Modal isOpen={openCreateModal} onClose={() => setOpenCreateModal(false)} hideHeader maxWidth='max-w-2xl'>
        <div className="p-6">
            <div className={styles.modalHeader}>
                <h3 className={styles.modalTitle}>Creez un Nouveau Cv</h3>
                <button onClick={() => setOpenCreateModal(false)} className={styles.modalCloseButton}>
                    X
                </button>
            </div>
            <CreateResumeForm onSuccess={() => {
                setOpenCreateModal(false);
                fetchAllResumes();
            }} />
        </div>
      </Modal>

      {/* delete Modal */}

      <Modal isOpen={showDeleteConfirm} onClose={() => setShowDeleteConfirm(false)} title="confirmation de suppression"
        showActionBtn actionBtnText='Supprimer' actionBtnClassName = 'bg-red-600 hover:bg-red-700'
        onActionClick={handleDeleteResume}>
            <div className="p-4">
                <div className="flex flex-col items-center text-center">
                    <div className={styles.deleteIconWrapper}>
                        <LucideTrash2 size={24} className="text-orange-600" />
                    </div>

                    <h3 className={styles.deleteTitle}>Supprimer le Cv</h3>
                    <p className={styles.deleteText}>
                        Etes vous sur de vouloir supprime ce Cv ?
                    </p>

                </div>
            </div>

      </Modal>
      
    </DashboardLayout>
  );
};

export default Dashboard;
