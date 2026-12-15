CREATE DEFINER=`root`@`localhost` PROCEDURE `deducting`()
BEGIN
 UPDATE employee SET salary = salary - 1500 WHERE id = 20;

END