import {
  formatDate,
  getDaysDifference,
  isDateInPast,
  isToday,
  getRelativeTimeString,
} from '../../utils/dateUtils';

describe('Date Utils', () => {
  describe('formatDate', () => {
    it('should format date correctly', () => {
      // Create a date for January 15, 2023
      const testDate = new Date(2023, 0, 15);
      
      // Test the formatting
      expect(formatDate(testDate)).toBe('Jan 15, 2023');
    });
  });
  
  describe('getDaysDifference', () => {
    it('should return positive days for future dates', () => {
      const today = new Date(2023, 5, 1); // June 1, 2023
      const futureDate = new Date(2023, 5, 11); // June 11, 2023
      
      expect(getDaysDifference(futureDate, today)).toBe(10);
    });
    
    it('should return negative days for past dates', () => {
      const today = new Date(2023, 5, 11); // June 11, 2023
      const pastDate = new Date(2023, 5, 1); // June 1, 2023
      
      expect(getDaysDifference(pastDate, today)).toBe(-10);
    });
  });
  
  describe('isDateInPast', () => {
    it('should return true for past dates', () => {
      // Mock current date to 2023-06-10
      const realDate = Date;
      global.Date = class extends Date {
        constructor(...args: any[]) {
          if (args.length === 0) {
            return new realDate(2023, 5, 10); // June 10, 2023
          }
          return new realDate(...args);
        }
      } as typeof Date;
      
      const pastDate = new Date(2023, 5, 1); // June 1, 2023
      expect(isDateInPast(pastDate)).toBe(true);
      
      // Restore original Date
      global.Date = realDate;
    });
    
    it('should return false for future dates', () => {
      // Mock current date to 2023-06-10
      const realDate = Date;
      global.Date = class extends Date {
        constructor(...args: any[]) {
          if (args.length === 0) {
            return new realDate(2023, 5, 10); // June 10, 2023
          }
          return new realDate(...args);
        }
      } as typeof Date;
      
      const futureDate = new Date(2023, 5, 20); // June 20, 2023
      expect(isDateInPast(futureDate)).toBe(false);
      
      // Restore original Date
      global.Date = realDate;
    });
  });
  
  describe('isToday', () => {
    it('should return true for today', () => {
      // Mock current date to 2023-06-10
      const realDate = Date;
      global.Date = class extends Date {
        constructor(...args: any[]) {
          if (args.length === 0) {
            return new realDate(2023, 5, 10); // June 10, 2023
          }
          return new realDate(...args);
        }
      } as typeof Date;
      
      const today = new Date(2023, 5, 10); // June 10, 2023
      expect(isToday(today)).toBe(true);
      
      // Restore original Date
      global.Date = realDate;
    });
    
    it('should return false for other dates', () => {
      // Mock current date to 2023-06-10
      const realDate = Date;
      global.Date = class extends Date {
        constructor(...args: any[]) {
          if (args.length === 0) {
            return new realDate(2023, 5, 10); // June 10, 2023
          }
          return new realDate(...args);
        }
      } as typeof Date;
      
      const otherDate = new Date(2023, 5, 11); // June 11, 2023
      expect(isToday(otherDate)).toBe(false);
      
      // Restore original Date
      global.Date = realDate;
    });
  });
  
  describe('getRelativeTimeString', () => {
    let realDate: typeof Date;
    
    beforeEach(() => {
      // Mock current date to 2023-06-10
      realDate = Date;
      global.Date = class extends Date {
        constructor(...args: any[]) {
          if (args.length === 0) {
            return new realDate(2023, 5, 10); // June 10, 2023
          }
          return new realDate(...args);
        }
      } as typeof Date;
    });
    
    afterEach(() => {
      // Restore original Date
      global.Date = realDate;
    });
    
    it('should return "Today" for today', () => {
      const today = new Date(2023, 5, 10); // June 10, 2023
      expect(getRelativeTimeString(today)).toBe('Today');
    });
    
    it('should return "Yesterday" for yesterday', () => {
      const yesterday = new Date(2023, 5, 9); // June 9, 2023
      expect(getRelativeTimeString(yesterday)).toBe('Yesterday');
    });
    
    it('should return "Tomorrow" for tomorrow', () => {
      const tomorrow = new Date(2023, 5, 11); // June 11, 2023
      expect(getRelativeTimeString(tomorrow)).toBe('Tomorrow');
    });
    
    it('should return "X days ago" for past dates', () => {
      const pastDate = new Date(2023, 5, 5); // June 5, 2023
      expect(getRelativeTimeString(pastDate)).toBe('5 days ago');
    });
    
    it('should return "In X days" for future dates', () => {
      const futureDate = new Date(2023, 5, 15); // June 15, 2023
      expect(getRelativeTimeString(futureDate)).toBe('In 5 days');
    });
  });
});