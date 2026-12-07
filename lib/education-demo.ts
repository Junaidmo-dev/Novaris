export const campuses = ['North Valley Academy', 'Riverbend School', 'Pine Grove Academy', 'Eastview School', 'Cedar Hill Academy', 'Lakewood School', 'Westbridge Academy', 'Oak Ridge School', 'Meadowbrook Academy', 'Summit View School', 'Brookside Academy', 'Clearwater School', 'Maple Grove Academy', 'Hillcrest School', 'Willow Creek Academy']
export const years = ['2025–26', '2024–25', '2023–24']
export const periods = ['Quarter 1', 'Quarter 2', 'Quarter 3', 'Quarter 4']
export const cohorts = ['All students', 'New students', 'Continuing students']

export type Student = { id: number; name: string; campus: string; grade: number; cohort: string; attendance: number; proficient: boolean; growth: number; qualityIssue: string | null; intervention: string }
export type Filters = { campus: string; year: string; grade: string; period: string; cohort: string }
const firstNames = ['Avery', 'Jordan', 'Riley', 'Morgan', 'Casey', 'Taylor', 'Parker', 'Quinn', 'Reese', 'Cameron', 'Drew', 'Skyler', 'Sage', 'Rowan', 'Emerson']
const lastNames = ['Adler', 'Bennett', 'Chen', 'Diaz', 'Ellis', 'Foster', 'Garcia', 'Hayes', 'Iqbal', 'Jones', 'Kim', 'Lewis', 'Martin', 'Patel', 'Reed', 'Singh', 'Turner']

export function studentsFor(filters: Filters): Student[] {
  const yearIndex = years.indexOf(filters.year)
  const periodIndex = periods.indexOf(filters.period)
  return campuses.flatMap((campus, campusIndex) => Array.from({ length: 307 }, (_, index) => {
    const id = campusIndex * 307 + index + 1
    const grade = (index * 7 + campusIndex * 3) % 13
    const cohort = (index + campusIndex) % 5 === 0 ? 'New students' : 'Continuing students'
    const campusAttendanceOffset = (campusIndex * 5) % 9 - 4
    const campusProficiencyThreshold = 62 + (campusIndex * 7) % 23
    const campusGrowthOffset = (campusIndex * 3) % 11 - 5
    const attendance = Math.max(0, Math.min(100, 84 + campusAttendanceOffset + ((index * 11 + campusIndex * 7 + yearIndex * 3 + periodIndex * 2) % 17)))
    const growth = Math.max(0, Math.min(100, 35 + campusGrowthOffset + ((index * 13 + campusIndex * 7 + periodIndex * 4 + yearIndex * 3) % 51)))
    const issue = (index * 3 + campusIndex + periodIndex + yearIndex) % 29 === 0 ? 'Assessment record needs review' : (index + campusIndex * 3 + periodIndex) % 47 === 0 ? 'Attendance record needs review' : null
    return { id, name: `${firstNames[id % firstNames.length]} ${lastNames[Math.floor(id / firstNames.length) % lastNames.length]}`, campus, grade, cohort, attendance, proficient: (index * 7 + campusIndex * 5 + yearIndex * 3 + periodIndex) % 100 < campusProficiencyThreshold, growth, qualityIssue: issue, intervention: attendance < 90 ? 'Attendance support' : growth < 45 ? 'Academic support' : 'None' }
  }).filter(student => (yearIndex === 0 || student.id % (yearIndex === 1 ? 20 : 10) !== 0) && (filters.campus === 'All campuses' || student.campus === filters.campus) && (filters.grade === 'All grades' || String(student.grade) === filters.grade) && (filters.cohort === 'All students' || student.cohort === filters.cohort)))
}
export function metrics(students: Student[]) {
  const count = students.length
  const percent = (n: number) => count ? n / count * 100 : 0
  return { count, attendance: count ? students.reduce((sum, s) => sum + s.attendance, 0) / count : 0 , chronic: percent(students.filter(s => s.attendance < 90).length), proficiency: percent(students.filter(s => s.proficient).length), growth: count ? students.reduce((sum, s) => sum + s.growth, 0) / count : 0, quality: percent(students.filter(s => !s.qualityIssue).length), interventions: students.filter(s => s.intervention !== 'None').length }
}
export const gradeLabel = (grade: number) => grade === 0 ? 'Kindergarten' : `Grade ${grade}`
export const pct = (value: number) => `${value.toFixed(1)}%`
