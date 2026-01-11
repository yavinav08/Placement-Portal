export const pdfFilter = (req, file, cb) => {
  if (file.mimetype == "application/pdf") {
    cb(null, true);
  } else {
    cb(new Error("Not a PDF File!!"), false);
  }
};

export const csvFilter = (req, file, cb) => {
  if (file.mimetype == "text/csv" || file.mimetype == "application/vnd.ms-excel") {
    cb(null, true);
  } else {
    cb(new Error("Not a CSV File!!"), false);
  }
};

export const pdfCsvFilter = (req, file, cb) => {
  if (file.mimetype == "application/pdf" || file.mimetype == "text/csv") {
    cb(null, true);
  } else {
    cb(new Error("Not a PDF File!!"), false);
  }
};
