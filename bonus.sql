CREATE DEFINER=`root`@`localhost` PROCEDURE `bonus`()
BEGIN
 UPDATE employee SET salary = salary + 5000 WHERE id = 1;

END