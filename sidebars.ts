import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  manualSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Training Manuals',
      link: {
        type: 'doc',
        id: 'training/index',
      },
      items: [
        'training/training-system-overview-and-replication-guide',
        'training/pastor-training-manual',
        'training/local-church-leader-and-coordinator-training-manual',
        'training/student-missionary-training-manual',
        'training/facilitator-guide-train-the-trainer-manual',
        'training/training-assessment-and-completion-packet',
        'training/training-scenario-and-role-play-library',
        'training/visual-learning-notes-and-quick-references',
        'training/campus-ministry-starter-kit',
        'training/knowing-christ-bible-study-manual',
      ],
    },
    {
      type: 'category',
      label: 'Operating Documents',
      link: {
        type: 'doc',
        id: 'operating/index',
      },
      items: [
        'operating/xaph-mission-and-vision',
        'operating/source-outline',
        'operating/selective-chi-alpha-adoption-matrix',
        'operating/campus-ministry-guidelines',
        'operating/local-church-chapter-covenant',
        'operating/shared-campus-covenant',
        'operating/xa-campus-agreement',
        'operating/campus-branding-and-language-guide',
        'operating/shared-campus-coordinator-role-description',
        'operating/data-privacy-and-consent-protocol',
        'operating/campus-spiritual-needs-survey-and-consent-form',
        'operating/shared-campus-registration-packet',
        'operating/conflict-resolution-and-escalation-protocol',
        'operating/student-missionary-commitment-guide',
        'operating/student-referral-and-care-form',
        'operating/campus-ministry-30-60-90-starter-guide',
        'operating/modular-campus-ministry-training-framework',
        'operating/local-church-dgroup-guide',
        'operating/campus-ministry-reporting-dashboard',
        'operating/semester-review-dashboard',
        'operating/pastor-alignment-form',
        'operating/local-church-chapter-launch-form',
        'operating/partner-church-referral-map',
        'operating/local-church-integration-checklist',
        'operating/gospel-conversation-and-follow-up-pathway',
        'operating/approved-evangelism-tools-sheet',
        'operating/campus-prayer-and-presence-guide',
        'operating/new-believer-follow-up-guide',
        'operating/life-seminar-planning-template',
        'operating/local-church-campus-registration-packet',
      ],
    },
  ],
};

export default sidebars;
