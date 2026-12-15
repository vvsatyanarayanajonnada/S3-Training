CREATE DEFINER=`root`@`localhost` PROCEDURE `increment`()
BEGIN
UPDATE employee SET salary = salary + (salary * 10 / 100) WHERE id = 10;
END