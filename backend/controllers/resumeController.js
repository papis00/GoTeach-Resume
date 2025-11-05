import Resume from '../models/resumeModels.js';
import path from 'path';
import fs from 'fs';

// Create a new Resume
export const createResume = async (req, res) => {
    try {
        const { title } = req.body;

        // Default template
         const defaultResumeData = {
            profileInfo: {
                profileImg: null,
                previewUrl: '',
                fullName: '',
                designation: '',
                summary: '',
            },
            contactInfo: {
                email: '',
                phone: '',
                location: '',
                linkedin: '',
                github: '',
                website: '',
            },
            workExperience: [
                {
                    company: '',
                    role: '',
                    startDate: '',
                    endDate: '',
                    description: '',
                },
            ],
            education: [
                {
                    degree: '',
                    institution: '',
                    startDate: '',
                    endDate: '',
                },
            ],
            skills: [
                {
                    name: '',
                    progress: 0,
                },
            ],
            projects: [
                {
                    title: '',
                    description: '',
                    github: '',
                    liveDemo: '',
                },
            ],
            certifications: [
                {
                    title: '',
                    issuer: '',
                    year: '',
                },
            ],
            languages: [
                {
                    name: '',
                    progress: '',
                },
            ],
            interests: [''],
        };

        const newResume = await Resume.create({
            userId: req.user.id,
            title,
            ...defaultResumeData,
            ...req.body, // Override with any provided data
        })
        res.status(201).json(newResume);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
        
    }
}

// Get all resumes for a user

export const getUserResumes = async (req, res) => {
    try {
        const resumes = await Resume.find({ userId: req.user.id }).sort({ updatedAt: -1 });
        res.status(200).json(resumes);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
}

// Get Resume by ID
export const getResumeById = async (req, res) => {
    try {
        const resume = await Resume.findOne({ _id: req.params.id, userId: req.user.id });
        if (!resume) {
            return res.status(404).json({ message: 'Resume not found' });
        }
        res.status(200).json(resume);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
}

// Update Resume by ID
export const updateResume = async (req, res) => {
    try {
        const resume = await Resume.findOne({
            _id: req.params.id,
            userId: req.user.id,
        })
        if (!resume) {
            return res.status(404).json({ message: 'Resume not found' });
        }

        // Merge updated resume
        Object.assign(resume, req.body);
        // Save changes
        const savedResume = await resume.save();
        res.json(savedResume);
        
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
        
    }
}

// Delete Resume 
export const deleteResume = async (req, res) => {
    try {
        const resume = await Resume.findOne({
            _id: req.params.id,
            userId: req.user.id,
        })
        if (!resume) {
            return res.status(404).json({ message: 'Resume not found' });
        }
        // create a uploads folder and store the resume
        const uploadsFolder = path.join(process.cwd(), 'uploads');

        // delete thumbnail
        if (resume.thumbnailLink) {
            const oldThumbnailPath = path.join(uploadsFolder, path.basename(resume.thumbnailLink));
            if (fs.existsSync(oldThumbnailPath)) {
                fs.unlinkSync(oldThumbnailPath);
            }
        }
        if (resume.profileInfo?.profilePreviewUrl) {
            const oldProfilePath = path.join(uploadsFolder, path.basename(resume.profileInfo.profilePreviewUrl));
            if (fs.existsSync(oldProfilePath)) {
                fs.unlinkSync(oldProfilePath);
            }   
        }

        // Delete resume
        const deleted = await Resume.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
        if (!deleted) {
            return res.status(404).json({ message: 'Resume not found' });
        }
        res.status(204).json({ message: 'Resume deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
}