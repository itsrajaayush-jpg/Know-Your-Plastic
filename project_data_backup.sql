--
-- PostgreSQL database dump
--

\restrict R7CAx3rUxGwtWMox1c2SrVWr80MzTDYhYgk8NIC3CTXwPaf70Xs4wJ22o3ZIhbC

-- Dumped from database version 16.10
-- Dumped by pg_dump version 16.10

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: collection_centres; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.collection_centres (
    id integer NOT NULL,
    name text NOT NULL,
    address text NOT NULL,
    city text NOT NULL,
    latitude double precision NOT NULL,
    longitude double precision NOT NULL,
    type text NOT NULL
);


ALTER TABLE public.collection_centres OWNER TO postgres;

--
-- Name: collection_centres_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.collection_centres_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.collection_centres_id_seq OWNER TO postgres;

--
-- Name: collection_centres_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.collection_centres_id_seq OWNED BY public.collection_centres.id;


--
-- Name: modules; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.modules (
    id integer NOT NULL,
    title text NOT NULL,
    content text NOT NULL,
    category text NOT NULL,
    "order" integer NOT NULL
);


ALTER TABLE public.modules OWNER TO postgres;

--
-- Name: modules_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.modules_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.modules_id_seq OWNER TO postgres;

--
-- Name: modules_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.modules_id_seq OWNED BY public.modules.id;


--
-- Name: plastic_types; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.plastic_types (
    id integer NOT NULL,
    code integer NOT NULL,
    name text NOT NULL,
    description text NOT NULL,
    common_products text[] NOT NULL,
    recyclability text NOT NULL,
    disposal_method text NOT NULL
);


ALTER TABLE public.plastic_types OWNER TO postgres;

--
-- Name: plastic_types_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.plastic_types_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.plastic_types_id_seq OWNER TO postgres;

--
-- Name: plastic_types_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.plastic_types_id_seq OWNED BY public.plastic_types.id;


--
-- Name: products; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.products (
    id integer NOT NULL,
    name text NOT NULL,
    plastic_type_id integer,
    disposal_steps text NOT NULL,
    recyclable boolean DEFAULT true
);


ALTER TABLE public.products OWNER TO postgres;

--
-- Name: products_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.products_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.products_id_seq OWNER TO postgres;

--
-- Name: products_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.products_id_seq OWNED BY public.products.id;


--
-- Name: success_stories; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.success_stories (
    id integer NOT NULL,
    user_name text NOT NULL,
    story text NOT NULL,
    rating integer DEFAULT 5 NOT NULL
);


ALTER TABLE public.success_stories OWNER TO postgres;

--
-- Name: success_stories_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.success_stories_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.success_stories_id_seq OWNER TO postgres;

--
-- Name: success_stories_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.success_stories_id_seq OWNED BY public.success_stories.id;


--
-- Name: collection_centres id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.collection_centres ALTER COLUMN id SET DEFAULT nextval('public.collection_centres_id_seq'::regclass);


--
-- Name: modules id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.modules ALTER COLUMN id SET DEFAULT nextval('public.modules_id_seq'::regclass);


--
-- Name: plastic_types id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.plastic_types ALTER COLUMN id SET DEFAULT nextval('public.plastic_types_id_seq'::regclass);


--
-- Name: products id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.products ALTER COLUMN id SET DEFAULT nextval('public.products_id_seq'::regclass);


--
-- Name: success_stories id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.success_stories ALTER COLUMN id SET DEFAULT nextval('public.success_stories_id_seq'::regclass);


--
-- Data for Name: collection_centres; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.collection_centres (id, name, address, city, latitude, longitude, type) FROM stdin;
7	Indiranagar Recycling Hub	100 Feet Rd, Indiranagar	Bengaluru	12.9784	77.6408	Recycling Centre
8	Koramangala Collection Point	80 Feet Rd, Koramangala	Bengaluru	12.9352	77.6245	Collection Point
9	Jayanagar Waste Recovery	4th Block, Jayanagar	Bengaluru	12.9298	77.5809	Recycling Centre
10	Whitefield Eco Center	ITPL Main Rd, Whitefield	Bengaluru	12.9845	77.7477	Recycling Centre
11	MG Road Collection Unit	MG Road	Bengaluru	12.9747	77.6094	Collection Point
12	HSR Layout Recycling	27th Main, HSR Layout	Bengaluru	12.9121	77.6446	Recycling Centre
13	Malleshwaram Drop-off	18th Cross, Malleshwaram	Bengaluru	12.9988	77.5711	Collection Point
14	Hebbal Recovery Center	Near Hebbal Flyover	Bengaluru	13.0358	77.597	Recycling Centre
15	Electronic City Point	Phase 1, Electronic City	Bengaluru	12.8452	77.6632	Collection Point
16	Bannerghatta Eco Hub	Bannerghatta Road	Bengaluru	12.8718	77.5946	Recycling Centre
\.


--
-- Data for Name: modules; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.modules (id, title, content, category, "order") FROM stdin;
1	What is Plastic?	Plastic is a synthetic material made from a wide range of organic polymers...	Basics	1
2	Why Segregate?	Segregation prevents contamination, ensuring recyclable materials can actually be processed...	Basics	2
3	Myth: Crushing Bottles	Yes, you should crush bottles! It saves space in trucks and bins, making transport more efficient.	Myths	3
4	Paper vs Plastic Straws	Paper straws decompose, unlike plastic. However, reusable metal or silicone straws are the best option.	Myths	4
5	Reduce & Reuse	The best way to manage waste is not to create it. Bring your own bag, bottle, and cup.	Action	5
\.


--
-- Data for Name: plastic_types; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.plastic_types (id, code, name, description, common_products, recyclability, disposal_method) FROM stdin;
1	1	PET	Polyethylene Terephthalate - Clear, tough, and solvent resistant.	{"Water bottles","Soft drink bottles","Food jars"}	Highly Recyclable	Empty, rinse, crush, and place in the recycling bin.
2	2	HDPE	High-Density Polyethylene - Stiff plastic used for robust containers.	{"Milk jugs","Shampoo bottles","Detergent bottles"}	Widely Recycled	Rinse and recycle. Caps can usually be left on.
3	3	PVC	Polyvinyl Chloride - Versatile but difficult to recycle.	{Pipes,"Cable insulation","Medical tubing"}	Hard to Recycle	Check local specialist facilities. Do not put in home recycling.
4	4	LDPE	Low-Density Polyethylene - Flexible plastic often used in bags.	{"Shopping bags","Squeezable bottles","Bread bags"}	Recyclable at Store Drop-offs	Return to grocery store collection points. Do not put in curbside bin.
5	5	PP	Polypropylene - Tough and heat resistant.	{"Yogurt containers",Straws,"Bottle caps"}	Widely Recycled	Rinse and place in recycling bin.
6	6	PS	Polystyrene - Lightweight but bulky (Styrofoam).	{"Disposable cups","Takeout containers","Packing peanuts"}	Difficult to Recycle	Avoid if possible. Dispose in general waste unless specialized collection exists.
7	7	Other	Miscellaneous plastics (Bioplastics, Polycarbonate, etc.)	{"Baby bottles",CDs,"Medical storage"}	Varies	Check packaging. Usually general waste.
\.


--
-- Data for Name: products; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.products (id, name, plastic_type_id, disposal_steps, recyclable) FROM stdin;
1	Water Bottle	1	Empty, crush, recycle.	t
2	Soda Bottle	1	Empty, crush, recycle.	t
3	Milk Jug	2	Rinse, cap on, recycle.	t
4	Shampoo Bottle	2	Rinse, recycle.	t
5	Plastic Bag	4	Bundle and drop off at grocery store.	t
6	Yogurt Cup	5	Rinse, recycle.	t
7	Straw	5	Dispose in general waste (often too small to recycle).	t
8	Styrofoam Cup	6	General waste.	t
9	Bubble Wrap	4	Store drop-off with bags.	t
\.


--
-- Data for Name: success_stories; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.success_stories (id, user_name, story, rating) FROM stdin;
1	John Doe	I organize a group to collect plastic waste from the seashore every weekend. We ensure it gets recycled properly, keeping our beaches clean and protecting marine life.	5
\.


--
-- Name: collection_centres_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.collection_centres_id_seq', 16, true);


--
-- Name: modules_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.modules_id_seq', 5, true);


--
-- Name: plastic_types_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.plastic_types_id_seq', 7, true);


--
-- Name: products_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.products_id_seq', 9, true);


--
-- Name: success_stories_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.success_stories_id_seq', 1, true);


--
-- Name: collection_centres collection_centres_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.collection_centres
    ADD CONSTRAINT collection_centres_pkey PRIMARY KEY (id);


--
-- Name: modules modules_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.modules
    ADD CONSTRAINT modules_pkey PRIMARY KEY (id);


--
-- Name: plastic_types plastic_types_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.plastic_types
    ADD CONSTRAINT plastic_types_pkey PRIMARY KEY (id);


--
-- Name: products products_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.products
    ADD CONSTRAINT products_pkey PRIMARY KEY (id);


--
-- Name: success_stories success_stories_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.success_stories
    ADD CONSTRAINT success_stories_pkey PRIMARY KEY (id);


--
-- Name: products products_plastic_type_id_plastic_types_id_fk; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.products
    ADD CONSTRAINT products_plastic_type_id_plastic_types_id_fk FOREIGN KEY (plastic_type_id) REFERENCES public.plastic_types(id);


--
-- PostgreSQL database dump complete
--

\unrestrict R7CAx3rUxGwtWMox1c2SrVWr80MzTDYhYgk8NIC3CTXwPaf70Xs4wJ22o3ZIhbC

