CREATE DEFINER=`root`@`localhost` PROCEDURE `employeecount_of_a_particular_company`()
BEGIN
select count(*) as total_employees from employee WHERE companyname = 'TCS';

END