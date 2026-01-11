import fs from 'fs'
import path from 'path'

export const ensureFoldersExist = () => {

    const foldersList = [
        'uploads/announcements',
        'uploads/cv',
        'uploads/company',
        'uploads/downloadData',
        'uploads/jobCVs',
        'uploads/jobs',
        'uploads/studentData',
        'uploads/resultData',
        'uploads/waitListData',
        'uploads/shortListData',
    ];

    foldersList.forEach(folder => {
      const folderPath = path.resolve(folder);
      if (!fs.existsSync(folderPath)) {
        fs.mkdirSync(folderPath, { recursive: true });
        // console.log(`Created folder: ${folderPath}`);
      }
    });
}
  

  