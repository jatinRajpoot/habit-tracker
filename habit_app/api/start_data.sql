INSERT INTO USER (username)
values
('www'),
('zzz');

INSERT INTO HABIT (username, title, date_created)
values
('www','placeholder habit 1', '2021-06-11'),
('www','placeholder habit 2', '2021-06-04'),
('zzz', 'habit 1', '2021-06-15');

INSERT INTO HABIT_ACTION (username, habit_id, action_dt)
values
('www', 1, DATE('2020-04-21')),
('www', 1, DATE('2021-06-12')),
('www', 1, DATE('2021-06-13')),
('www', 2, DATE('2021-06-11')),
('www', 2, DATE('2021-06-13')),
('www', 2, DATE('2021-06-16')),
('zzz',3,DATE('2021-06-16'));