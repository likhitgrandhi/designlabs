"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NoDataIllustration = exports.Error404Illustration = exports.AddStudentIllustration = exports.AddStaffIllustration = exports.AddClassIllustration = exports.ResourcesIllustration = exports.ProjectOverviewIllustration = exports.NoSearchResultsIllustration = exports.NoAccessIllustration = exports.LEIllustraton = exports.EvidenceIllustration = exports.DeadlinesIllustration = exports.ChatIllustration = exports.AssessmentIllustration = exports.AcademicHonestyIllustration = exports.PlaceholderEightRectangleMobileIllustration = exports.PlaceholderSevenRectangleMobileIllustration = exports.PlaceholderSixRectangleMobileIllustration = exports.PlaceholderFiveRectangleMobileIllustration = exports.PlaceholderFourRectangleMobileIllustration = exports.PlaceholderThreeRectangleMobileIllustration = exports.PlaceholderTwoRectangleMobileIllustration = exports.PlaceholderOneRectangleMobileIllustration = exports.PlaceholderEightMobileIllustration = exports.PlaceholderSevenMobileIllustration = exports.PlaceholderSixMobileIllustration = exports.PlaceholderFiveMobileIllustration = exports.PlaceholderFourMobileIllustration = exports.PlaceholderThreeMobileIllustration = exports.PlaceholderTwoMobileIllustration = exports.PlaceholderOneMobileIllustration = exports.PlaceholderEightRectangleIllustration = exports.PlaceholderSevenRectangleIllustration = exports.PlaceholderSixRectangleIllustration = exports.PlaceholderFiveRectangleIllustration = exports.PlaceholderFourRectangleIllustration = exports.PlaceholderThreeRectangleIllustration = exports.PlaceholderTwoRectangleIllustration = exports.PlaceholderOneRectangleIllustration = exports.PlaceholderEightIllustration = exports.PlaceholderSevenIllustration = exports.PlaceholderSixIllustration = exports.PlaceholderFiveIllustration = exports.PlaceholderFourIllustration = exports.PlaceholderThreeIllustration = exports.PlaceholderTwoIllustration = exports.PlaceholderOneIllustration = exports.THUMB_URL_CUSTOM = exports.CLOUD_ASSETS_BASE_URL = exports.CLOUD_URL = void 0;
exports.SubjectsDesktopIllustration = exports.AssessmentClipboardIllustration = exports.NoRubricIllustration = exports.NoTeachersIllustration = exports.DocumentAIIllustration = exports.NoSubjectPointBasedAssessmentsIllustration = exports.NoCategorySetPointBasedAssessmentsIllustration = exports.TechnicalGlitchIllustration = exports.NoWorkbookTemplatesIllustration = exports.AllCompletedIllustration = exports.NoFamilyChannelIllustration = exports.NoChannelIllustration = exports.AnnouncementDraftsIllustration = exports.WarningIllustration = exports.NoChecklistIllustration = exports.NoTemplatesIllustration = exports.NoServiceAsActionInsightsIllustration = exports.NoChartIllustration = exports.NoProjectIllustration = exports.NoUnitFoundIllustration = exports.NoSearchInFilterIllustration = exports.NoEvaluationCriteriaIllustration = exports.NoPeriodsTodayIllustration = exports.EvaluationAuthorizationCycleIllustration = exports.ConfigurePeriodsIllustration = exports.AttendanceSchoolClosedIllustration = exports.NoSchoolPoliciesIllustration = exports.NoSchoolEventIllustration = exports.NoScheduleIllustration = exports.NoProgressReportIllustration = exports.NoFilterResultIllustration = exports.NoNotificationIllustration = exports.NoMessagesIllustration = exports.NoFoldersIllustration = exports.NoClassesIllustration = exports.NoAssignmentIllustration = exports.NoAnnouncementSearchIllustration = exports.NoAnnouncementIllustration = exports.ScheduledAssignmentIllustration = exports.GoalIllustration = exports.CompletedAssignmentIllustration = exports.AnnouncementIllustration = exports.StudentProgressIllustration = exports.TeachersResourcesIllustration = exports.NothingScheduledIllustration = exports.NothingCompletedIllustration = exports.NothingAssignedIllustration = exports.NoDataScheduledIllustration = exports.NoEvaluationsIllustration = exports.LEforEvaluationIllustration = void 0;
exports.NoProgressReportMobileIllustration = exports.NoFilterResultMobileIllustration = exports.NoNotificationMobileIllustration = exports.NoMessagesMobileIllustration = exports.NoFoldersMobileIllustration = exports.NoClassesMobileIllustration = exports.NoAssignmentMobileIllustration = exports.NoAnnouncementSearchMobileIllustration = exports.NoAnnouncementMobileIllustration = exports.ScheduledAssignmentMobileIllustration = exports.GoalMobileIllustration = exports.CompletedAssignmentMobileIllustration = exports.AnnouncementMobileIllustration = exports.StudentProgressMobileIllustration = exports.TeachersResourcesMobileIllustration = exports.NothingScheduledMobileIllustration = exports.NothingCompletedMobileIllustration = exports.NothingAssignedMobileIllustration = exports.NoDataScheduledMobileIllustration = exports.NoEvaluationsMobileIllustration = exports.LEforEvaluationMobileIllustration = exports.NoDataMobileIllustration = exports.Error404MobileIllustration = exports.AddStudentMobileIllustration = exports.AddStaffMobileIllustration = exports.AddClassMobileIllustration = exports.ResourcesMobileIllustration = exports.ProjectOverviewMobileIllustration = exports.NoSearchResultsMobileIllustration = exports.NoAccessMobileIllustration = exports.LEMobileIllustration = exports.EvidenceMobileIllustration = exports.DeadlinesMobileIllustration = exports.ChatMobileIllustration = exports.AssessmentMobileIllustration = exports.AcademicHonestyMobileIllustration = exports.NoTeachersMobileIllustration = exports.NoInternetMobileIllustration = exports.NoStudentMobileIllustration = exports.NoUnitsFoundMobileIllustration = exports.StudentFeedbackMobileIllustration = exports.AITutorGetStartedIllustration = exports.NoFilesSubmittedIllustration = exports.AssignmentNotSubmittedIllustration = exports.AssignmentSubmissionNotRequiredIllustration = exports.AssignmentSubmissionClosedIllustration = exports.AutomaticallySubmittedAssignmentIllustration = exports.TimedAssignmentIllustration = exports.PausedAssignmentIllustration = exports.GetStartedAssignmentIllustration = void 0;
exports.PlaceholderRectangeMobileIllustrations = exports.PlaceholderSquareMobileIllustrations = exports.PlaceholderRectangeIllustrations = exports.PlaceholderSquareIllustrations = exports.EmptyStateIllustrations = exports.EmptyStateIllustrationsMobile = exports.AITutorGetStartedMobileIllustration = exports.NoFilesSubmittedMobileIllustration = exports.AssignmentNotSubmittedMobileIllustration = exports.AssignmentSubmissionNotRequiredMobileIllustration = exports.AssignmentSubmissionClosedMobileIllustration = exports.TimedAssignmentMobileIllustration = exports.PausedAssignmentMobileIllustration = exports.GetStartedAssignmentMobileIllustration = exports.DocumentAIMobileIllustration = exports.NoSubjectPointBasedAssessmentsMobileIllustration = exports.NoCategorySetPointBasedAssessmentsMobileIllustration = exports.TechnicalGlitchMobileIllustration = exports.NoWorkbookTemplatesMobileIllustration = exports.AllCompletedMobileIllustration = exports.NoFamilyChannelMobileIllustration = exports.NoChannelMobileIllustration = exports.AnnouncementDraftsMobileIllustration = exports.WarningMobileIllustration = exports.NoChecklistMobileIllustration = exports.NoTemplatesMobileIllustration = exports.NoServiceAsActionInsightsMobileIllustration = exports.NoChartMobileIllustration = exports.NoProjectMobileIllustration = exports.NoSearchInFilterMobileIllustration = exports.NoEvaluationCriteriaMobileIllustration = exports.NoPeriodsTodayMobileIllustration = exports.EvaluationAuthorizationCycleMobileIllustration = exports.ConfigurePeriodsMobileIllustration = exports.AttendanceSchoolClosedMobileIllustration = exports.NoSchoolPoliciesMobileIllustration = exports.NoSchoolEventMobileIllustration = exports.NoScheduleMobileIllustration = void 0;
exports.CLOUD_URL = "https://cloud.toddleapp.com";
exports.CLOUD_ASSETS_BASE_URL = "https://cloud.toddleapp.com/assets";
exports.THUMB_URL_CUSTOM = exports.CLOUD_URL + "/thumber/";
var WEB_ILLUSTRATIONS_BASE_URL = exports.CLOUD_ASSETS_BASE_URL + "/illustrations";
var MOBILE_ILLUSTRATIONS_BASE_URL = exports.CLOUD_ASSETS_BASE_URL + "/illustrations/mobile";
//Placeholder Square illustrations 1:1
exports.PlaceholderOneIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/PlaceholderOne.svg";
exports.PlaceholderTwoIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/PlaceholderTwo.svg";
exports.PlaceholderThreeIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/PlaceholderThree.svg";
exports.PlaceholderFourIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/PlaceholderFour.svg";
exports.PlaceholderFiveIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/PlaceholderFive.svg";
exports.PlaceholderSixIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/PlaceholderSix.svg";
exports.PlaceholderSevenIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/PlaceholderSeven.svg";
exports.PlaceholderEightIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/PlaceholderEight.svg";
//Placeholder Rectange illustrations 4:3
exports.PlaceholderOneRectangleIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/PlaceholderOneRectangle.svg";
exports.PlaceholderTwoRectangleIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/PlaceholderTwoRectangle.svg";
exports.PlaceholderThreeRectangleIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/PlaceholderThreeRectangle.svg";
exports.PlaceholderFourRectangleIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/PlaceholderFourRectangle.svg";
exports.PlaceholderFiveRectangleIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/PlaceholderFiveRectangle.svg";
exports.PlaceholderSixRectangleIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/PlaceholderSixRectangle.svg";
exports.PlaceholderSevenRectangleIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/PlaceholderSevenRectangle.svg";
exports.PlaceholderEightRectangleIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/PlaceholderEightRectangle.svg";
//Placeholder Square Mobile illustrations 1:1
exports.PlaceholderOneMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/PlaceholderOneMobile.png";
exports.PlaceholderTwoMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/PlaceholderTwoMobile.png";
exports.PlaceholderThreeMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/PlaceholderThreeMobile.png";
exports.PlaceholderFourMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/PlaceholderFourMobile.png";
exports.PlaceholderFiveMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/PlaceholderFiveMobile.png";
exports.PlaceholderSixMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/PlaceholderSixMobile.png";
exports.PlaceholderSevenMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/PlaceholderSevenMobile.png";
exports.PlaceholderEightMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/PlaceholderEightMobile.png";
//Placeholder Rectange Mobile illustrations 4:3
exports.PlaceholderOneRectangleMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/PlaceholderOneRectangleMobile.png";
exports.PlaceholderTwoRectangleMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/PlaceholderTwoRectangleMobile.png";
exports.PlaceholderThreeRectangleMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/PlaceholderThreeRectangleMobile.png";
exports.PlaceholderFourRectangleMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/PlaceholderFourRectangleMobile.png";
exports.PlaceholderFiveRectangleMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/PlaceholderFiveRectangleMobile.png";
exports.PlaceholderSixRectangleMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/PlaceholderSixRectangleMobile.png";
exports.PlaceholderSevenRectangleMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/PlaceholderSevenRectangleMobile.png";
exports.PlaceholderEightRectangleMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/PlaceholderEightRectangleMobile.png";
//Empty state Illustrations
exports.AcademicHonestyIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/AcademicHonesty.svg";
exports.AssessmentIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/Assessment.svg";
exports.ChatIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/Chat.svg";
exports.DeadlinesIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/Deadlines.svg";
exports.EvidenceIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/Evidence.svg";
exports.LEIllustraton = WEB_ILLUSTRATIONS_BASE_URL + "/LE.svg";
exports.NoAccessIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NoAccess.svg";
exports.NoSearchResultsIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NoSearchResults.svg";
exports.ProjectOverviewIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/ProjectOverview.svg";
exports.ResourcesIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/Resources.svg";
exports.AddClassIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/AddClass.svg";
exports.AddStaffIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/AddStaff.svg";
exports.AddStudentIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/AddStudent.svg";
exports.Error404Illustration = WEB_ILLUSTRATIONS_BASE_URL + "/Error404.svg";
exports.NoDataIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NoData.svg";
exports.LEforEvaluationIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/LEforEvaluation.svg";
exports.NoEvaluationsIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NoEvaluations.svg";
exports.NoDataScheduledIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NoDataScheduled.svg";
exports.NothingAssignedIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NothingAssigned.svg";
exports.NothingCompletedIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NothingCompleted.svg";
exports.NothingScheduledIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NothingScheduled.svg";
exports.TeachersResourcesIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/TeachersResources.svg";
exports.StudentProgressIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/StudentProgress.svg";
exports.AnnouncementIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/Announcement.svg";
exports.CompletedAssignmentIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/CompletedAssignment.svg";
exports.GoalIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/Goal.svg";
exports.ScheduledAssignmentIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/ScheduledAssignment.svg";
exports.NoAnnouncementIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NoAnnouncement.svg";
exports.NoAnnouncementSearchIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NoAnnouncementSearch.svg";
exports.NoAssignmentIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NoAssignment.svg";
exports.NoClassesIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NoClasses.svg";
exports.NoFoldersIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NoFolders.svg";
exports.NoMessagesIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NoMessages.svg";
exports.NoNotificationIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NoNotification.svg";
exports.NoFilterResultIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NoFilterResult.svg";
exports.NoProgressReportIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NoProgressReport.svg";
exports.NoScheduleIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NoSchedule.svg";
exports.NoSchoolEventIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NoSchoolEvent.svg";
exports.NoSchoolPoliciesIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NoSchoolPolicies.svg";
exports.AttendanceSchoolClosedIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/AttendanceSchoolClosed.svg";
exports.ConfigurePeriodsIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/ConfigurePeriods.svg";
exports.EvaluationAuthorizationCycleIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/EvaluationAuthorizationCycle.svg";
exports.NoPeriodsTodayIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NoPeriodsToday.svg";
exports.NoEvaluationCriteriaIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NoEvaluationCriteria.svg";
exports.NoSearchInFilterIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NoSearchInFilter.svg";
exports.NoUnitFoundIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NoUnitFound.svg";
exports.NoProjectIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NoProject.svg";
exports.NoChartIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NoChart.svg";
exports.NoServiceAsActionInsightsIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NoServiceAsActionInsights.svg";
exports.NoTemplatesIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NoTemplates.svg";
exports.NoChecklistIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NoChecklist.svg";
exports.WarningIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/Warning.svg";
exports.AnnouncementDraftsIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/AnnouncementDrafts.svg";
exports.NoChannelIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NoChannel.svg";
exports.NoFamilyChannelIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NoFamilyChannel.svg";
exports.AllCompletedIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/AllCompleted.svg";
exports.NoWorkbookTemplatesIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NoWorkbookTemplates.svg";
exports.TechnicalGlitchIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/TechnicalGlitch.svg";
exports.NoCategorySetPointBasedAssessmentsIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NoCategorySetPointBasedAssessments.svg";
exports.NoSubjectPointBasedAssessmentsIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NoSubjectPointBasedAssessments.svg";
exports.DocumentAIIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/DocumentAI.svg";
exports.NoTeachersIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NoTeachers.svg"; // deprecated
exports.NoRubricIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NoRubric.svg"; // deprecated
exports.AssessmentClipboardIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/AssessmentClipboard.svg"; // deprecated
exports.SubjectsDesktopIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/SubjectsDesktop.svg"; // deprecated
exports.GetStartedAssignmentIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/GetStartedAssignment.svg";
exports.PausedAssignmentIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/PausedAssignment.svg";
exports.TimedAssignmentIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/TimedAssignment.svg";
exports.AutomaticallySubmittedAssignmentIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/AutomaticallySubmittedAssignment.svg";
exports.AssignmentSubmissionClosedIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/AssignmentSubmissionClosed.svg";
exports.AssignmentSubmissionNotRequiredIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/AssignmentSubmissionNotRequired.svg";
exports.AssignmentNotSubmittedIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/AssignmentNotSubmitted.svg";
exports.NoFilesSubmittedIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/NoFilesSubmitted.svg";
exports.AITutorGetStartedIllustration = WEB_ILLUSTRATIONS_BASE_URL + "/AITutorGetStarted.svg";
/*Empty state illustrations PNGs for mobile */
exports.StudentFeedbackMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/StudentFeedbackMobile.png";
exports.NoUnitsFoundMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoUnitFound.png";
exports.NoStudentMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoStudent.png";
exports.NoInternetMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoInternet.png";
exports.NoTeachersMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoTeachers.png";
exports.AcademicHonestyMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/AcademicHonesty.png";
exports.AssessmentMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/Assessment.png";
exports.ChatMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/Chat.png";
exports.DeadlinesMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/Deadlines.png";
exports.EvidenceMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/Evidence.png";
exports.LEMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/LE.png";
exports.NoAccessMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoAccess.png";
exports.NoSearchResultsMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoSearchResults.png";
exports.ProjectOverviewMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/ProjectOverview.png";
exports.ResourcesMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/Resources.png";
exports.AddClassMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/AddClass.png";
exports.AddStaffMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/AddStaff.png";
exports.AddStudentMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/AddStudent.png";
exports.Error404MobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/Error404.png";
exports.NoDataMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoData.png";
exports.LEforEvaluationMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/LEforEvaluation.png";
exports.NoEvaluationsMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoEvaluations.png";
exports.NoDataScheduledMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoDataScheduled.png";
exports.NothingAssignedMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NothingAssigned.png";
exports.NothingCompletedMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NothingCompleted.png";
exports.NothingScheduledMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NothingScheduled.png";
exports.TeachersResourcesMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/TeachersResources.png";
exports.StudentProgressMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/StudentProgress.png";
exports.AnnouncementMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/Announcement.png";
exports.CompletedAssignmentMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/CompletedAssignment.png";
exports.GoalMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/Goal.png";
exports.ScheduledAssignmentMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/ScheduledAssignment.png";
exports.NoAnnouncementMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoAnnouncement.png";
exports.NoAnnouncementSearchMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoAnnouncementSearch.png";
exports.NoAssignmentMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoAssignment.png";
exports.NoClassesMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoClasses.png";
exports.NoFoldersMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoFolders.png";
exports.NoMessagesMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoMessages.png";
exports.NoNotificationMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoNotification.png";
exports.NoFilterResultMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoFilterResult.png";
exports.NoProgressReportMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoProgressReport.png";
exports.NoScheduleMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoSchedule.png";
exports.NoSchoolEventMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoSchoolEvent.png";
exports.NoSchoolPoliciesMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoSchoolPolicies.png";
exports.AttendanceSchoolClosedMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/AttendanceSchoolClosed.png";
exports.ConfigurePeriodsMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/ConfigurePeriods.png";
exports.EvaluationAuthorizationCycleMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/EvaluationAuthorizationCycle.png";
exports.NoPeriodsTodayMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoPeriodsToday.png";
exports.NoEvaluationCriteriaMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoEvaluationCriteria.png";
exports.NoSearchInFilterMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoSearchInFilter.png";
exports.NoProjectMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoProject.png";
exports.NoChartMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoChart.png";
exports.NoServiceAsActionInsightsMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoServiceAsActionInsights.png";
exports.NoTemplatesMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoTemplates.png";
exports.NoChecklistMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoChecklist.png";
exports.WarningMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/Warning.png";
exports.AnnouncementDraftsMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/AnnouncementDrafts.png";
exports.NoChannelMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoChannel.png";
exports.NoFamilyChannelMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoFamilyChannel.png";
exports.AllCompletedMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/AllCompleted.png";
exports.NoWorkbookTemplatesMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoWorkbookTemplates.png";
exports.TechnicalGlitchMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/TechnicalGlitch.png";
exports.NoCategorySetPointBasedAssessmentsMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoCategorySetPointBasedAssessments.png";
exports.NoSubjectPointBasedAssessmentsMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoSubjectPointBasedAssessments.png";
exports.DocumentAIMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/DocumentAI.png";
exports.GetStartedAssignmentMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/GetStartedAssignment.png";
exports.PausedAssignmentMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/PausedAssignment.png";
exports.TimedAssignmentMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/TimedAssignment.png";
exports.AssignmentSubmissionClosedMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/AssignmentSubmissionClosed.png";
exports.AssignmentSubmissionNotRequiredMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/AssignmentSubmissionNotRequired.png";
exports.AssignmentNotSubmittedMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/AssignmentNotSubmitted.png";
exports.NoFilesSubmittedMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/NoFilesSubmitted.png";
exports.AITutorGetStartedMobileIllustration = MOBILE_ILLUSTRATIONS_BASE_URL + "/AITutorGetStarted.png";
/*empty state illustrations for mobile end */
exports.EmptyStateIllustrationsMobile = {
    NoStudentMobileIllustration: exports.NoStudentMobileIllustration,
    StudentFeedbackMobileIllustration: exports.StudentFeedbackMobileIllustration,
    NoInternetMobileIllustration: exports.NoInternetMobileIllustration,
    NoUnitsFoundMobileIllustration: exports.NoUnitsFoundMobileIllustration,
    NoTeachersMobileIllustration: exports.NoTeachersMobileIllustration,
    AcademicHonestyMobileIllustration: exports.AcademicHonestyMobileIllustration,
    AssessmentMobileIllustration: exports.AssessmentMobileIllustration,
    ChatMobileIllustration: exports.ChatMobileIllustration,
    DeadlinesMobileIllustration: exports.DeadlinesMobileIllustration,
    EvidenceMobileIllustration: exports.EvidenceMobileIllustration,
    LEMobileIllustration: exports.LEMobileIllustration,
    NoAccessMobileIllustration: exports.NoAccessMobileIllustration,
    NoSearchResultsMobileIllustration: exports.NoSearchResultsMobileIllustration,
    ProjectOverviewMobileIllustration: exports.ProjectOverviewMobileIllustration,
    ResourcesMobileIllustration: exports.ResourcesMobileIllustration,
    AddClassMobileIllustration: exports.AddClassMobileIllustration,
    AddStaffMobileIllustration: exports.AddStaffMobileIllustration,
    AddStudentMobileIllustration: exports.AddStudentMobileIllustration,
    Error404MobileIllustration: exports.Error404MobileIllustration,
    NoDataMobileIllustration: exports.NoDataMobileIllustration,
    LEforEvaluationMobileIllustration: exports.LEforEvaluationMobileIllustration,
    NoEvaluationsMobileIllustration: exports.NoEvaluationsMobileIllustration,
    NoDataScheduledMobileIllustration: exports.NoDataScheduledMobileIllustration,
    NothingAssignedMobileIllustration: exports.NothingAssignedMobileIllustration,
    NothingCompletedMobileIllustration: exports.NothingCompletedMobileIllustration,
    NothingScheduledMobileIllustration: exports.NothingScheduledMobileIllustration,
    TeachersResourcesMobileIllustration: exports.TeachersResourcesMobileIllustration,
    StudentProgressMobileIllustration: exports.StudentProgressMobileIllustration,
    AnnouncementMobileIllustration: exports.AnnouncementMobileIllustration,
    CompletedAssignmentMobileIllustration: exports.CompletedAssignmentMobileIllustration,
    GoalMobileIllustration: exports.GoalMobileIllustration,
    ScheduledAssignmentMobileIllustration: exports.ScheduledAssignmentMobileIllustration,
    NoAnnouncementMobileIllustration: exports.NoAnnouncementMobileIllustration,
    NoAnnouncementSearchMobileIllustration: exports.NoAnnouncementSearchMobileIllustration,
    NoAssignmentMobileIllustration: exports.NoAssignmentMobileIllustration,
    NoClassesMobileIllustration: exports.NoClassesMobileIllustration,
    NoFoldersMobileIllustration: exports.NoFoldersMobileIllustration,
    NoMessagesMobileIllustration: exports.NoMessagesMobileIllustration,
    NoNotificationMobileIllustration: exports.NoNotificationMobileIllustration,
    NoFilterResultMobileIllustration: exports.NoFilterResultMobileIllustration,
    NoProgressReportMobileIllustration: exports.NoProgressReportMobileIllustration,
    NoScheduleMobileIllustration: exports.NoScheduleMobileIllustration,
    NoSchoolEventMobileIllustration: exports.NoSchoolEventMobileIllustration,
    NoSchoolPoliciesMobileIllustration: exports.NoSchoolPoliciesMobileIllustration,
    AttendanceSchoolClosedMobileIllustration: exports.AttendanceSchoolClosedMobileIllustration,
    ConfigurePeriodsMobileIllustration: exports.ConfigurePeriodsMobileIllustration,
    EvaluationAuthorizationCycleMobileIllustration: exports.EvaluationAuthorizationCycleMobileIllustration,
    NoPeriodsTodayMobileIllustration: exports.NoPeriodsTodayMobileIllustration,
    NoEvaluationCriteriaMobileIllustration: exports.NoEvaluationCriteriaMobileIllustration,
    NoSearchInFilterMobileIllustration: exports.NoSearchInFilterMobileIllustration,
    NoProjectMobileIllustration: exports.NoProjectMobileIllustration,
    NoChartMobileIllustration: exports.NoChartMobileIllustration,
    NoServiceAsActionInsightsMobileIllustration: exports.NoServiceAsActionInsightsMobileIllustration,
    NoTemplatesMobileIllustration: exports.NoTemplatesMobileIllustration,
    NoChecklistMobileIllustration: exports.NoChecklistMobileIllustration,
    WarningMobileIllustration: exports.WarningMobileIllustration,
    AnnouncementDraftsMobileIllustration: exports.AnnouncementDraftsMobileIllustration,
    NoChannelMobileIllustration: exports.NoChannelMobileIllustration,
    NoFamilyChannelMobileIllustration: exports.NoFamilyChannelMobileIllustration,
    AllCompletedMobileIllustration: exports.AllCompletedMobileIllustration,
    NoWorkbookTemplatesMobileIllustration: exports.NoWorkbookTemplatesMobileIllustration,
    TechnicalGlitchMobileIllustration: exports.TechnicalGlitchMobileIllustration,
    NoCategorySetPointBasedAssessmentsMobileIllustration: exports.NoCategorySetPointBasedAssessmentsMobileIllustration,
    NoSubjectPointBasedAssessmentsMobileIllustration: exports.NoSubjectPointBasedAssessmentsMobileIllustration,
    DocumentAIMobileIllustration: exports.DocumentAIMobileIllustration,
    GetStartedAssignmentMobileIllustration: exports.GetStartedAssignmentMobileIllustration,
    PausedAssignmentMobileIllustration: exports.PausedAssignmentMobileIllustration,
    TimedAssignmentMobileIllustration: exports.TimedAssignmentMobileIllustration,
    AssignmentSubmissionClosedMobileIllustration: exports.AssignmentSubmissionClosedMobileIllustration,
    AssignmentSubmissionNotRequiredMobileIllustration: exports.AssignmentSubmissionNotRequiredMobileIllustration,
    AssignmentNotSubmittedMobileIllustration: exports.AssignmentNotSubmittedMobileIllustration,
    NoFilesSubmittedMobileIllustration: exports.NoFilesSubmittedMobileIllustration,
    AITutorGetStartedMobileIllustration: exports.AITutorGetStartedMobileIllustration,
};
exports.EmptyStateIllustrations = {
    AcademicHonestyIllustration: exports.AcademicHonestyIllustration,
    AssessmentIllustration: exports.AssessmentIllustration,
    ChatIllustration: exports.ChatIllustration,
    DeadlinesIllustration: exports.DeadlinesIllustration,
    EvidenceIllustration: exports.EvidenceIllustration,
    LEIllustraton: exports.LEIllustraton,
    NoAccessIllustration: exports.NoAccessIllustration,
    NoSearchResultsIllustration: exports.NoSearchResultsIllustration,
    ProjectOverviewIllustration: exports.ProjectOverviewIllustration,
    ResourcesIllustration: exports.ResourcesIllustration,
    AddClassIllustration: exports.AddClassIllustration,
    AddStaffIllustration: exports.AddStaffIllustration,
    AddStudentIllustration: exports.AddStudentIllustration,
    Error404Illustration: exports.Error404Illustration,
    NoDataIllustration: exports.NoDataIllustration,
    LEforEvaluationIllustration: exports.LEforEvaluationIllustration,
    NoEvaluationsIllustration: exports.NoEvaluationsIllustration,
    NoDataScheduledIllustration: exports.NoDataScheduledIllustration,
    NothingAssignedIllustration: exports.NothingAssignedIllustration,
    NothingCompletedIllustration: exports.NothingCompletedIllustration,
    NothingScheduledIllustration: exports.NothingScheduledIllustration,
    TeachersResourcesIllustration: exports.TeachersResourcesIllustration,
    StudentProgressIllustration: exports.StudentProgressIllustration,
    AnnouncementIllustration: exports.AnnouncementIllustration,
    AnnouncementDraftsIllustration: exports.AnnouncementDraftsIllustration,
    CompletedAssignmentIllustration: exports.CompletedAssignmentIllustration,
    GoalIllustration: exports.GoalIllustration,
    ScheduledAssignmentIllustration: exports.ScheduledAssignmentIllustration,
    NoAnnouncementIllustration: exports.NoAnnouncementIllustration,
    NoAnnouncementSearchIllustration: exports.NoAnnouncementSearchIllustration,
    NoAssignmentIllustration: exports.NoAssignmentIllustration,
    NoClassesIllustration: exports.NoClassesIllustration,
    NoFoldersIllustration: exports.NoFoldersIllustration,
    NoMessagesIllustration: exports.NoMessagesIllustration,
    NoNotificationIllustration: exports.NoNotificationIllustration,
    NoFilterResultIllustration: exports.NoFilterResultIllustration,
    NoProgressReportIllustration: exports.NoProgressReportIllustration,
    NoScheduleIllustration: exports.NoScheduleIllustration,
    NoSchoolEventIllustration: exports.NoSchoolEventIllustration,
    NoSchoolPoliciesIllustration: exports.NoSchoolPoliciesIllustration,
    AttendanceSchoolClosedIllustration: exports.AttendanceSchoolClosedIllustration,
    ConfigurePeriodsIllustration: exports.ConfigurePeriodsIllustration,
    EvaluationAuthorizationCycleIllustration: exports.EvaluationAuthorizationCycleIllustration,
    NoPeriodsTodayIllustration: exports.NoPeriodsTodayIllustration,
    NoEvaluationCriteriaIllustration: exports.NoEvaluationCriteriaIllustration,
    NoSearchInFilterIllustration: exports.NoSearchInFilterIllustration,
    NoUnitFoundIllustration: exports.NoUnitFoundIllustration,
    NoProjectIllustration: exports.NoProjectIllustration,
    NoChartIllustration: exports.NoChartIllustration,
    NoServiceAsActionInsightsIllustration: exports.NoServiceAsActionInsightsIllustration,
    NoTemplatesIllustration: exports.NoTemplatesIllustration,
    NoChecklistIllustration: exports.NoChecklistIllustration,
    WarningIllustration: exports.WarningIllustration,
    NoChannelIllustration: exports.NoChannelIllustration,
    NoFamilyChannelIllustration: exports.NoFamilyChannelIllustration,
    AllCompletedIllustration: exports.AllCompletedIllustration,
    NoWorkbookTemplatesIllustration: exports.NoWorkbookTemplatesIllustration,
    TechnicalGlitchIllustration: exports.TechnicalGlitchIllustration,
    NoCategorySetPointBasedAssessmentsIllustration: exports.NoCategorySetPointBasedAssessmentsIllustration,
    NoSubjectPointBasedAssessmentsIllustration: exports.NoSubjectPointBasedAssessmentsIllustration,
    DocumentAIIllustration: exports.DocumentAIIllustration,
    AssessmentClipboardIllustration: exports.AssessmentClipboardIllustration,
    SubjectsDesktopIllustration: exports.SubjectsDesktopIllustration,
    NoRubricIllustration: exports.NoRubricIllustration,
    NoTeachersIllustration: exports.NoTeachersIllustration,
    GetStartedAssignmentIllustration: exports.GetStartedAssignmentIllustration,
    PausedAssignmentIllustration: exports.PausedAssignmentIllustration,
    TimedAssignmentIllustration: exports.TimedAssignmentIllustration,
    AutomaticallySubmittedAssignmentIllustration: exports.AutomaticallySubmittedAssignmentIllustration,
    AssignmentSubmissionClosedIllustration: exports.AssignmentSubmissionClosedIllustration,
    AssignmentSubmissionNotRequiredIllustration: exports.AssignmentSubmissionNotRequiredIllustration,
    AssignmentNotSubmittedIllustration: exports.AssignmentNotSubmittedIllustration,
    NoFilesSubmittedIllustration: exports.NoFilesSubmittedIllustration,
    AITutorGetStartedIllustration: exports.AITutorGetStartedIllustration,
};
exports.PlaceholderSquareIllustrations = {
    PlaceholderOneIllustration: exports.PlaceholderOneIllustration,
    PlaceholderTwoIllustration: exports.PlaceholderTwoIllustration,
    PlaceholderThreeIllustration: exports.PlaceholderThreeIllustration,
    PlaceholderFourIllustration: exports.PlaceholderFourIllustration,
    PlaceholderFiveIllustration: exports.PlaceholderFiveIllustration,
    PlaceholderSixIllustration: exports.PlaceholderSixIllustration,
    PlaceholderSevenIllustration: exports.PlaceholderSevenIllustration,
    PlaceholderEightIllustration: exports.PlaceholderEightIllustration,
};
exports.PlaceholderRectangeIllustrations = {
    PlaceholderOneRectangleIllustration: exports.PlaceholderOneRectangleIllustration,
    PlaceholderTwoRectangleIllustration: exports.PlaceholderTwoRectangleIllustration,
    PlaceholderThreeRectangleIllustration: exports.PlaceholderThreeRectangleIllustration,
    PlaceholderFourRectangleIllustration: exports.PlaceholderFourRectangleIllustration,
    PlaceholderFiveRectangleIllustration: exports.PlaceholderFiveRectangleIllustration,
    PlaceholderSixRectangleIllustration: exports.PlaceholderSixRectangleIllustration,
    PlaceholderSevenRectangleIllustration: exports.PlaceholderSevenRectangleIllustration,
    PlaceholderEightRectangleIllustration: exports.PlaceholderEightRectangleIllustration,
};
exports.PlaceholderSquareMobileIllustrations = {
    PlaceholderOneMobileIllustration: exports.PlaceholderOneMobileIllustration,
    PlaceholderTwoMobileIllustration: exports.PlaceholderTwoMobileIllustration,
    PlaceholderThreeMobileIllustration: exports.PlaceholderThreeMobileIllustration,
    PlaceholderFourMobileIllustration: exports.PlaceholderFourMobileIllustration,
    PlaceholderFiveMobileIllustration: exports.PlaceholderFiveMobileIllustration,
    PlaceholderSixMobileIllustration: exports.PlaceholderSixMobileIllustration,
    PlaceholderSevenMobileIllustration: exports.PlaceholderSevenMobileIllustration,
    PlaceholderEightMobileIllustration: exports.PlaceholderEightMobileIllustration,
};
exports.PlaceholderRectangeMobileIllustrations = {
    PlaceholderOneRectangleMobileIllustration: exports.PlaceholderOneRectangleMobileIllustration,
    PlaceholderTwoRectangleMobileIllustration: exports.PlaceholderTwoRectangleMobileIllustration,
    PlaceholderThreeRectangleMobileIllustration: exports.PlaceholderThreeRectangleMobileIllustration,
    PlaceholderFourRectangleMobileIllustration: exports.PlaceholderFourRectangleMobileIllustration,
    PlaceholderFiveRectangleMobileIllustration: exports.PlaceholderFiveRectangleMobileIllustration,
    PlaceholderSixRectangleMobileIllustration: exports.PlaceholderSixRectangleMobileIllustration,
    PlaceholderSevenRectangleMobileIllustration: exports.PlaceholderSevenRectangleMobileIllustration,
    PlaceholderEightRectangleMobileIllustration: exports.PlaceholderEightRectangleMobileIllustration,
};
