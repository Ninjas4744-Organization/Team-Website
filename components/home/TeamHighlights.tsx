import Image from "next/image";
import styled from "styled-components";
import {colors, fontSizes, mQuery} from "@/styles/vars";
import {IoPerson, IoTrophy} from "react-icons/io5";

type HighlightCardProps = {
	title: string;
	description: string;
};

type IconBoxProps = {
	title: string;
	children: React.ReactNode;
};

type HighlightItem = HighlightCardProps & {
	icon: React.ReactNode;
};

const TeamHighlightsContainer = styled.div`
	position: relative;
	background: ${colors.background};
	display: flex;
	flex-direction: column;
	justify-content: center;
	padding: 3.5rem 2rem;
	width: 100vw;

	> * {
		width: 100%;
	}

	> ._highlights {
		width: 100%;
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
		justify-content: center;

		${mQuery.desktop} {
			flex-direction: row;
		}

		> ._highlight {
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			gap: 0.9rem;
			width: 100%;
		}
	}
`;

const NinjasLogo = styled(Image)`
	display: block;
	filter: brightness(0) invert(1);
`;

export const TeamHighlights: React.FC = () => {
	const highlights: HighlightItem[] = [
		{
			title: "Establishment",
			description: "Da Vinci 4744 was founded in 2013 under the name Ninjas at Amal Sciences and Arts High School in Hadera. We began as a small team working out of a tiny storage room and have grown over the years into the team we are today.",
			icon: <NinjasLogo src="/assets/NinjasLogo.svg" alt="Original Ninjas team logo" width={48} height={48}/>,
		},
		{
			title: "Competitions",
			description: "We’ve competed in 30 competitions throughout our history, with our most recent years being our most successful, showing how our team has grown since 2013.",
			icon: <IoTrophy size={36} color="white" aria-hidden="true"/>,
		},
		{
			title: "Members",
			description: "Our team brings together 40 members with a shared passion for robotics. Together, we design, build, and compete, developing our skills and learning from every challenge along the way.",
			icon: <IoPerson size={36} color="white" aria-hidden="true"/>,
		},
	];

	return (
		<TeamHighlightsContainer>
			<div className="_highlights">
				{highlights.map((highlight, index) => (
					<div key={index} className="_highlight">
						<HighlightCard description={highlight.description} title={highlight.title}/>
						<IconBox title={highlight.title}>{highlight.icon}</IconBox>
					</div>
				))}
			</div>
		</TeamHighlightsContainer>
	);
};

const IconBoxContainer = styled.div`
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;

	> ._icon {
		border-radius: 50%;
		border: 1px solid ${colors.accent};
		background: ${colors.accentSoft};
		box-shadow: 0 0.75rem 1.5rem rgba(22, 38, 49, 0.16);
		height: 5rem;
		width: 5rem;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	> ._title {
		color: ${colors.accentHover};
		font-size: ${fontSizes.small};
		font-weight: 700;
		letter-spacing: 0.04em;
		margin-top: 0.25rem;
		text-transform: uppercase;
	}
`;
const IconBox: React.FC<IconBoxProps> = ({title, children}) => {
	return (
		<IconBoxContainer>
			<div className="_icon">
				{children}
			</div>
			<p className="_title">
				{title}
			</p>
		</IconBoxContainer>
	);
};

const HighlightCardContainer = styled.div`
	border-radius: 18px;
	border: 1px solid ${colors.border};
	box-shadow: 0 1.25rem 2.5rem rgba(22, 38, 49, 0.16);
	background: ${colors.surface};
	display: flex;
	flex-direction: column;
	min-height: 200px;
	max-width: 24rem;
	padding: 1.35rem;
	text-align: center;
	transition: transform 220ms ease, border-color 220ms ease, box-shadow 220ms ease;

	&:hover {
		border-color: ${colors.borderStrong};
		box-shadow: 0 1.5rem 3rem rgba(22, 38, 49, 0.24);
		transform: translateY(-4px);
	}

	> ._heading {
		font-weight: bold;
		font-size: ${fontSizes.large};
		color: ${colors.text.primary};
		margin-bottom: 0.75rem;
	}

	> ._desc {
		margin: 0;
		font-size: ${fontSizes.small};
		color: ${colors.text.secondary};
		line-height: 1.6;
	}
`;
const HighlightCard: React.FC<HighlightCardProps> = ({title, description}) => {
	return (
		<HighlightCardContainer>
			<h2 className="_heading">
				{title}
			</h2>
			<p className="_desc">
				{description}
			</p>
		</HighlightCardContainer>
	);
};
