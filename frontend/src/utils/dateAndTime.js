
/*
    This function extract date and time from `createdAt` field
    example: createdAt: 2022-08-09T11:30:50.991Z 
    return { date: 09/08/2022, time: 11:30:50}
*/
export const extractDateAndTime = (createdAt) => {
  if (createdAt === undefined || createdAt.length < 19) {
    return "";
  }
  const dateAndTime = {
    date:
      createdAt.substr(8, 2) +
      "/" +
      createdAt.substr(5, 2) +
      "/" +
      createdAt.substr(0, 4),
    time: createdAt.substr(11, 8),
  };
  return dateAndTime;
};

