const {Medicine,MedicineService}=require('../src/model');
describe('Medicine',()=>{
 test.each([['TC-01','00:00',true],['TC-02','23:59',true],['TC-03','-00:01',false],['TC-04','24:00',false]])('%s time %s validity %s',(id,time,expected)=>{
  // Arrange
  const med=new Medicine('M1','Vitamin C',time);
  // Act
  const actual=med.isValid();
  // Assert
  expect(actual).toBe(expected);
 });
 test('B1 rejects empty name',()=>{
  // Arrange
  const med=new Medicine('M1','','08:00');
  // Act
  const actual=med.isValid();
  // Assert
  expect(actual).toBe(false);
 });
 test('B1 rejects whitespace name',()=>{
  // Arrange
  const med=new Medicine('M1','   ','08:00');
  // Act
  const actual=med.isValid();
  // Assert
  expect(actual).toBe(false);
 });
});
describe('MedicineService',()=>{
 test.each([['TC-01','Vitamin C','00:00',true],['TC-02','Vitamin C','23:59',true],['TC-03','Vitamin C','-00:01',false],['TC-04','Vitamin C','24:00',false],['TC-06','','08:00',false],['TC-07','Vitamin C','',false]])('%s saves only valid medicine',(id,name,time,expected)=>{
  // Arrange
  const store={save:jest.fn()},service=new MedicineService(store);
  // Act
  const result=service.addMedicine(name,time);
  // Assert
  expect(result.isOk()).toBe(expected);
  expect(store.save).toHaveBeenCalledTimes(expected?1:0);
 });
});
