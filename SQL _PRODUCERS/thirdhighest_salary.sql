CREATE DEFINER=`root`@`localhost` PROCEDURE `thirdhighest_salary`()
BEGIN
SELECT DISTINCT salary FROM employee ORDER BY salary DESC LIMIT 1 OFFSET 2;
END