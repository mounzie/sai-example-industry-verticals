// Below are built-in components that are available in the app, it's recommended to keep them as is
import { NextjsContentSdkComponent } from '@sitecore-content-sdk/nextjs';


import { BYOCWrapper, FEaaSWrapper } from '@sitecore-content-sdk/nextjs';
import { Form } from '@sitecore-content-sdk/nextjs';

// end of built-in import section
import * as Title from 'src/components/title/Title';
import * as ThemeEditor from 'src/components/theme-editor/ThemeEditor';
import * as SocialFollow from 'src/components/social-follow/SocialFollow';
import * as SmcWelcomeHero from 'src/components/smc-welcome-hero/SmcWelcomeHero';
import * as SmcUpNext from 'src/components/smc-up-next/SmcUpNext';
import * as SmcQuickLinks from 'src/components/smc-quick-links/SmcQuickLinks';
import * as SmcLiveHero from 'src/components/smc-live-hero/SmcLiveHero';
import * as SmcHostCard from 'src/components/smc-host-card/SmcHostCard';
import * as SelectedArticles from 'src/components/selected-articles/SelectedArticles';
import * as SectionWrapper from 'src/components/section-wrapper/SectionWrapper';
import * as SearchResults from 'src/components/search-results/SearchResults';
import * as RowSplitter from 'src/components/row-splitter/RowSplitter';
import * as RichText from 'src/components/rich-text/RichText';
import * as Promo from 'src/components/promo/Promo';
import * as PartialDesignDynamicPlaceholder from 'src/components/partial-design-dynamic-placeholder/PartialDesignDynamicPlaceholder';
import * as PageContent from 'src/components/page-content/PageContent';
import * as SuggestionBlock from 'src/components/non-sitecore/search/SuggestionBlock';
import * as Spinner from 'src/components/non-sitecore/search/Spinner';
import * as SortOrder from 'src/components/non-sitecore/search/SortOrder';
import * as SearchResultsComponent from 'src/components/non-sitecore/search/SearchResultsComponent';
import * as SearchPagination from 'src/components/non-sitecore/search/SearchPagination';
import * as SearchFacets from 'src/components/non-sitecore/search/SearchFacets';
import * as ResultsPerPage from 'src/components/non-sitecore/search/ResultsPerPage';
import * as QuestionsAnswers from 'src/components/non-sitecore/search/QuestionsAnswers';
import * as QueryResultsSummary from 'src/components/non-sitecore/search/QueryResultsSummary';
import * as PreviewSearch from 'src/components/non-sitecore/search/PreviewSearch';
import * as HomeHighlighted from 'src/components/non-sitecore/search/HomeHighlighted';
import * as CardViewSwitcher from 'src/components/non-sitecore/search/CardViewSwitcher';
import * as ArticleHorizontalCard from 'src/components/non-sitecore/search/ArticleHorizontalCard';
import * as ArticleCard from 'src/components/non-sitecore/search/ArticleCard';
import * as Navigation from 'src/components/navigation/Navigation';
import * as MazdaVehicleTiles from 'src/components/mazda-vehicle-tiles/MazdaVehicleTiles';
import * as MazdaSplit from 'src/components/mazda-split/MazdaSplit';
import * as MazdaSpacer from 'src/components/mazda-spacer/MazdaSpacer';
import * as MazdaOwnerTools from 'src/components/mazda-owner-tools/MazdaOwnerTools';
import * as MazdaModelNav from 'src/components/mazda-model-nav/MazdaModelNav';
import * as MazdaHero from 'src/components/mazda-hero/MazdaHero';
import * as MazdaHeader from 'src/components/mazda-header/MazdaHeader';
import * as MazdaGallery from 'src/components/mazda-gallery/MazdaGallery';
import * as MazdaFooter from 'src/components/mazda-footer/MazdaFooter';
import * as MazdaBanner from 'src/components/mazda-banner/MazdaBanner';
import * as LinkList from 'src/components/link-list/LinkList';
import * as Image from 'src/components/image/Image';
import * as IaSupport from 'src/components/ia-support/IaSupport';
import * as IaStats from 'src/components/ia-stats/IaStats';
import * as IaServices from 'src/components/ia-services/IaServices';
import * as IaPartners from 'src/components/ia-partners/IaPartners';
import * as IaNews from 'src/components/ia-news/IaNews';
import * as IaMainHeader from 'src/components/ia-main-header/IaMainHeader';
import * as IaHero from 'src/components/ia-hero/IaHero';
import * as IaHeader from 'src/components/ia-header/IaHeader';
import * as IaFooter from 'src/components/ia-footer/IaFooter';
import * as HeroBanner from 'src/components/hero-banner/HeroBanner';
import * as Header from 'src/components/header/Header';
import * as GridStatusGauge from 'src/components/gridstatusgauge/GridStatusGauge';
import * as GridChartData from 'src/components/grid-demand/gridChartData';
import * as GridDemand from 'src/components/grid-demand/GridDemand';
import * as GridData from 'src/components/grid-conditions/gridData';
import * as GridConditions from 'src/components/grid-conditions/GridConditions';
import * as Footer from 'src/components/footer/Footer';
import * as Features from 'src/components/features/Features';
import * as ContentBlock from 'src/components/content-block/ContentBlock';
import * as Container from 'src/components/container/Container';
import * as ColumnSplitter from 'src/components/column-splitter/ColumnSplitter';
import * as BupaWhy from 'src/components/bupa-why/BupaWhy';
import * as BupaServices from 'src/components/bupa-services/BupaServices';
import * as BupaHero from 'src/components/bupa-hero/BupaHero';
import * as BupaHeader from 'src/components/bupa-header/BupaHeader';
import * as BupaFooter from 'src/components/bupa-footer/BupaFooter';
import * as BupaFaq from 'src/components/bupa-faq/BupaFaq';
import * as BupaApp from 'src/components/bupa-app/BupaApp';
import * as ArticleListing from 'src/components/article-listing/ArticleListing';
import * as ArticleDetails from 'src/components/article-details/ArticleDetails';

export const componentMap = new Map<string, NextjsContentSdkComponent>([
  ['BYOCWrapper', BYOCWrapper],
  ['FEaaSWrapper', FEaaSWrapper],
  ['Form', Form],
  ['Title', { ...Title }],
  ['ThemeEditor', { ...ThemeEditor }],
  ['SocialFollow', { ...SocialFollow }],
  ['SmcWelcomeHero', { ...SmcWelcomeHero }],
  ['SmcUpNext', { ...SmcUpNext }],
  ['SmcQuickLinks', { ...SmcQuickLinks }],
  ['SmcLiveHero', { ...SmcLiveHero }],
  ['SmcHostCard', { ...SmcHostCard }],
  ['SelectedArticles', { ...SelectedArticles }],
  ['SectionWrapper', { ...SectionWrapper }],
  ['SearchResults', { ...SearchResults }],
  ['RowSplitter', { ...RowSplitter }],
  ['RichText', { ...RichText }],
  ['Promo', { ...Promo }],
  ['PartialDesignDynamicPlaceholder', { ...PartialDesignDynamicPlaceholder }],
  ['PageContent', { ...PageContent }],
  ['SuggestionBlock', { ...SuggestionBlock }],
  ['Spinner', { ...Spinner }],
  ['SortOrder', { ...SortOrder }],
  ['SearchResultsComponent', { ...SearchResultsComponent }],
  ['SearchPagination', { ...SearchPagination }],
  ['SearchFacets', { ...SearchFacets }],
  ['ResultsPerPage', { ...ResultsPerPage }],
  ['QuestionsAnswers', { ...QuestionsAnswers }],
  ['QueryResultsSummary', { ...QueryResultsSummary }],
  ['PreviewSearch', { ...PreviewSearch }],
  ['HomeHighlighted', { ...HomeHighlighted }],
  ['CardViewSwitcher', { ...CardViewSwitcher }],
  ['ArticleHorizontalCard', { ...ArticleHorizontalCard }],
  ['ArticleCard', { ...ArticleCard }],
  ['Navigation', { ...Navigation, componentType: 'client' }],
  ['MazdaVehicleTiles', { ...MazdaVehicleTiles }],
  ['MazdaSplit', { ...MazdaSplit }],
  ['MazdaSpacer', { ...MazdaSpacer }],
  ['MazdaOwnerTools', { ...MazdaOwnerTools }],
  ['MazdaModelNav', { ...MazdaModelNav }],
  ['MazdaHero', { ...MazdaHero }],
  ['MazdaHeader', { ...MazdaHeader }],
  ['MazdaGallery', { ...MazdaGallery }],
  ['MazdaFooter', { ...MazdaFooter }],
  ['MazdaBanner', { ...MazdaBanner }],
  ['LinkList', { ...LinkList }],
  ['Image', { ...Image }],
  ['IaSupport', { ...IaSupport }],
  ['IaStats', { ...IaStats }],
  ['IaServices', { ...IaServices, componentType: 'client' }],
  ['IaPartners', { ...IaPartners, componentType: 'client' }],
  ['IaNews', { ...IaNews, componentType: 'client' }],
  ['IaMainHeader', { ...IaMainHeader, componentType: 'client' }],
  ['IaHero', { ...IaHero, componentType: 'client' }],
  ['IaHeader', { ...IaHeader, componentType: 'client' }],
  ['IaFooter', { ...IaFooter, componentType: 'client' }],
  ['HeroBanner', { ...HeroBanner }],
  ['Header', { ...Header, componentType: 'client' }],
  ['GridStatusGauge', { ...GridStatusGauge }],
  ['gridChartData', { ...GridChartData }],
  ['GridDemand', { ...GridDemand }],
  ['gridData', { ...GridData }],
  ['GridConditions', { ...GridConditions }],
  ['Footer', { ...Footer }],
  ['Features', { ...Features, componentType: 'client' }],
  ['ContentBlock', { ...ContentBlock }],
  ['Container', { ...Container }],
  ['ColumnSplitter', { ...ColumnSplitter }],
  ['BupaWhy', { ...BupaWhy }],
  ['BupaServices', { ...BupaServices, componentType: 'client' }],
  ['BupaHero', { ...BupaHero }],
  ['BupaHeader', { ...BupaHeader, componentType: 'client' }],
  ['BupaFooter', { ...BupaFooter }],
  ['BupaFaq', { ...BupaFaq, componentType: 'client' }],
  ['BupaApp', { ...BupaApp }],
  ['ArticleListing', { ...ArticleListing }],
  ['ArticleDetails', { ...ArticleDetails }],
]);

export default componentMap;
